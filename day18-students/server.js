const express = require('express');
const studentRoutes = require('./routes/students');

const app = express();
const PORT = 4001;

// Middleware to read JSON request bodies
app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Day 18 Students API'
    });
});

// Students API routes
app.use('/api/students', studentRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found'
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        error: 'Internal server error'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Students API running at http://localhost:${PORT}`);
});