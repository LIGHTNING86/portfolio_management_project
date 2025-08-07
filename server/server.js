const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const db = require('./config/db.js');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// --- API Routes ---
app.use('/api/stocks', require('./routes/stockRoutes.js'));
app.use('/api/portfolio', require('./routes/portfolioRoutes.js')); // ADD THIS LINE

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});