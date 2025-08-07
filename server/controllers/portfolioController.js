const db = require('../config/db.js').promise();

/**
 * @desc    Get a user's holdings with live market data.
 * @route   GET /api/portfolio/:userId/holdings
 */
const getUserHoldings = async (req, res) => {
    const portfolioId = 1; // Hardcoded for demonstration

    try {
        // UPDATED QUERY: Changed a.sector to d.Sector to get the sector from the correct table.
        const query = `
            SELECT 
                a.asset_name as name,
                a.ticker_symbol as ticker,
                d.Sector as sector,
                h.quantity,
                h.average_price as avgCost,
                d.Close as ltp
            FROM holdings h
            JOIN assets a ON h.asset_id = a.asset_id
            LEFT JOIN (
                SELECT d1.* FROM daily d1
                INNER JOIN (
                    SELECT Symbol, MAX(Date) AS MaxDate FROM daily GROUP BY Symbol
                ) d2 ON d1.Symbol = d2.Symbol AND d1.Date = d2.MaxDate
            ) d ON a.ticker_symbol = d.Symbol
            WHERE h.portfolio_id = ?;
        `;
        const [rows] = await db.query(query, [portfolioId]);
        res.json(rows);
    } catch (error) {
        console.error('Error fetching user holdings:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getUserHoldings
};