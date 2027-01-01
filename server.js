 const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

const bookRoutes = require('./routes/bookRoutes');
const memberRoutes = require('./routes/memberRoutes');

dotenv.config();

const app = express();

app.use(express.json());

// API Routes
app.use('/api/books', bookRoutes);
app.use('/api/members', memberRoutes);

// Home route
app.get('/', (req, res) => {
    res.send('Library Management System API is running!');
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        message: 'Internal server error'
    });
});

const PORT = process.env.PORT || 5000;

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();
