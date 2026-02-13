const express = require('express');
const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');
const authRoutes = require('./routes/authRoutes');

const userModel = require('./models/userModel');
const postModel = require('./models/postModel');
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middleware
app.use(express.json());
app.use(logger);

// Initialize DB Tables (Sequentially)
const initDb = async () => {
    await userModel.createTable();
    await postModel.createTable();
};
initDb();

// Routes
app.use('/users', userRoutes);
app.use('/posts', postRoutes);
app.use('/auth', authRoutes);

// Error Handling Middleware (must be last)
app.use(errorHandler);

module.exports = app;
