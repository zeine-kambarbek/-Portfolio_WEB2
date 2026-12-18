const express = require('express');
const app = express();

const profileRoutes = require('./routes/profileRoutes');

app.use(express.json());

app.use('/api/profiles', profileRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found'
    });
});

app.use((err, req, res, next) => {
    console.error(err);

    const statusCode = err.status || err.statusCode || 500;

    res.status(statusCode).json({
        error: statusCode === 400
            ? 'Invalid request data'
            : 'Internal Server Error'
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});