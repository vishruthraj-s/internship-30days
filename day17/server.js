
require('dotenv').config();

const express = require('express');
const booksRouter = require('./routes/books');
const requireApiKey = require('./middleware/apiKey');

const app = express();

// JSON middleware
app.use(express.json());

// Logger middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Protected books routes
app.use('/api/books', requireApiKey, booksRouter);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        error: 'Something went wrong'
    });
});

// Start server
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
