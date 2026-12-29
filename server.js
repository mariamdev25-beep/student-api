const express = require('express');
require('dotenv').config();
const pool = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
app.use(express.json());
app.use('/api/students', studentRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Student API is running' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, async() => {
    console.log(`Server running on port ${PORT}`);
    try {
        const connection = await pool.getConnection();
        console.log('Database connected successfully');
        connection.release();
    } catch (error) {
        console.log('Database connection failed:', error.message);
    }
});