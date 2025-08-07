// FILE: server/controllers/stockController.js
// This file has been updated with a robust getStockHistory function using explicit, separate queries.

const db = require('../config/db').promise();

// ... (All other functions like getMarketData, getTopMovers, etc., remain unchanged) ...

const getMarketData = async (req, res) => {
    try {
        const query = `
            SELECT d1.*
            FROM daily d1
            INNER JOIN (
                SELECT Symbol, MAX(Date) AS MaxDate
                FROM daily
                GROUP BY Symbol
            ) d2 ON d1.Symbol = d2.Symbol AND d1.Date = d2.MaxDate;
        `;
        const [rows] = await db.query(query);
        res.json(rows);
    } catch (error) {
        console.error('Error fetching market data:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

const getTopMovers = async (req, res) => {
    try {
        const query = `
            WITH LatestDay AS (
                SELECT * FROM daily WHERE Date = (SELECT MAX(Date) FROM daily)
            ),
            RankedMovers AS (
                SELECT
                    *,
                    ((Close - PrevClose) / PrevClose * 100) AS PctChange,
                    RANK() OVER (ORDER BY ((Close - PrevClose) / PrevClose * 100) DESC) as GainerRank,
                    RANK() OVER (ORDER BY ((Close - PrevClose) / PrevClose * 100) ASC) as LoserRank
                FROM LatestDay
            )
            SELECT CompanyName, Symbol as ticker, Close as price, 
                   CONCAT(
                       IF((Close - PrevClose) >= 0, '+', ''), 
                       FORMAT(Close - PrevClose, 2), 
                       ' (', 
                       FORMAT(PctChange, 2), 
                       '%)'
                   ) AS \`change\`,
                   (Close > PrevClose) as positive
            FROM RankedMovers
            WHERE GainerRank <= 4 OR LoserRank <= 4;
        `;
        const [rows] = await db.query(query);
        
        const gainers = rows.filter(r => r.positive).sort((a,b) => b.PctChange - a.PctChange).slice(0, 4);
        const losers = rows.filter(r => !r.positive).sort((a,b) => a.PctChange - b.PctChange).slice(0, 4);

        res.json({ topGainers: gainers, topLosers: losers });
    } catch (error) {
        console.error('Error fetching top movers:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

const getMostTraded = async (req, res) => {
    try {
        const query = `
            SELECT 
                CompanyName as name, 
                Symbol as ticker, 
                Close as price,
                (Close - PrevClose) as changeValue,
                ((Close - PrevClose) / PrevClose * 100) as changePercent
            FROM daily
            WHERE Date = (SELECT MAX(Date) FROM daily)
            ORDER BY Turnover DESC
            LIMIT 4;
        `;
        const [rows] = await db.query(query);
        const formattedRows = rows.map(row => ({
            name: row.name,
            ticker: row.ticker,
            price: `₹${parseFloat(row.price).toFixed(2)}`,
            change: `${row.changeValue >= 0 ? '+' : ''}${parseFloat(row.changeValue).toFixed(2)} (${parseFloat(row.changePercent).toFixed(2)}%)`,
            positive: row.changeValue >= 0
        }));
        res.json(formattedRows);
    } catch (error) {
        console.error('Error fetching most traded stocks:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

const getFullMarketMovers = async (req, res) => {
    try {
        const query = `
            SELECT 
                CompanyName as name, 
                Symbol as ticker, 
                Close as price,
                (Close - PrevClose) as changeValue,
                ((Close - PrevClose) / PrevClose * 100) as changePercent,
                Low as dayLow,
                High as dayHigh
            FROM daily
            WHERE Date = (SELECT MAX(Date) FROM daily)
            ORDER BY Turnover DESC;
        `;
        const [rows] = await db.query(query);
        const formattedRows = rows.map(row => ({
            name: row.name,
            ticker: row.ticker,
            price: parseFloat(row.price),
            change: `${row.changeValue >= 0 ? '+' : ''}${parseFloat(row.changeValue).toFixed(2)} (${parseFloat(row.changePercent).toFixed(2)}%)`,
            dayLow: parseFloat(row.dayLow),
            dayHigh: parseFloat(row.dayHigh),
            positive: row.changeValue >= 0
        }));
        res.json(formattedRows);
    } catch (error) {
        console.error('Error fetching full market movers:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

const getStockDetails = async (req, res) => {
    const { ticker } = req.params;
    try {
        const query = `
            SELECT 
                d.CompanyName as name, 
                d.Symbol as ticker, 
                d.Close as price,
                (d.Close - d.PrevClose) as changeValue,
                ((d.Close - d.PrevClose) / d.PrevClose * 100) as changePercent
            FROM daily d
            WHERE d.Symbol = ? AND d.Date = (SELECT MAX(Date) FROM daily WHERE Symbol = ?);
        `;
        const [rows] = await db.query(query, [ticker, ticker]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Stock not found' });
        }
        const stock = rows[0];
        const formattedStock = {
            name: stock.name,
            ticker: stock.ticker,
            price: `₹${parseFloat(stock.price).toFixed(2)}`,
            change: `${stock.changeValue >= 0 ? '+' : ''}${parseFloat(stock.changeValue).toFixed(2)} (${parseFloat(stock.changePercent).toFixed(2)}%)`,
            positive: stock.changeValue >= 0
        };
        res.json(formattedStock);
    } catch (error) {
        console.error(`Error fetching details for ${ticker}:`, error);
        res.status(500).json({ message: 'Server Error' });
    }
};


/**
 * @desc    Get historical data for a single stock.
 * @route   GET /api/stocks/history/:ticker?interval=weekly
 */
const getStockHistory = async (req, res) => {
    const { ticker } = req.params;
    const { interval } = req.query;

    let query;
    
    // FIX: Use a switch statement to build a separate, explicit query for each interval.
    // This is the most reliable way to handle different column names.
    switch (interval) {
        case 'minute':
            // Use `DateTime` and alias it as `Date` for the frontend
            query = `SELECT *, \`DateTime\` as Date FROM \`minute\` WHERE Symbol = ? ORDER BY \`DateTime\` ASC`;
            break;
        case 'daily':
            // `Date` column is already correct, but we alias for consistency
            query = `SELECT *, \`Date\` as Date FROM \`daily\` WHERE Symbol = ? ORDER BY \`Date\` ASC`;
            break;
        case 'weekly':
            // Use `OpeningDate` and alias it as `Date` for the frontend
            query = `SELECT *, \`OpeningDate\` as Date FROM \`weekly\` WHERE Symbol = ? ORDER BY \`OpeningDate\` ASC`;
            break;
        case 'monthly':
            // Use `OpeningDate` and alias it as `Date` for the frontend
            query = `SELECT *, \`OpeningDate\` as Date FROM \`monthly\` WHERE Symbol = ? ORDER BY \`OpeningDate\` ASC`;
            break;
        default:
            return res.status(400).json({ message: 'Invalid interval specified.' });
    }

    try {
        const [rows] = await db.query(query, [ticker]);
        res.json(rows);
    } catch (error) {
        console.error(`Error fetching ${interval} history for ${ticker}:`, error);
        res.status(500).json({ message: 'Server Error' });
    }
};


module.exports = {
    getMarketData,
    getTopMovers,
    getStockHistory,
    getMostTraded,
    getFullMarketMovers,
    getStockDetails 
};
