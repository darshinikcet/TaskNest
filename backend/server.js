
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
const taskRoutes = require('./routes/taskRoutes');

app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to TaskNest API'
    });
});

const startServer = async () => {
    await connectDB();

    app.listen(process.env.PORT || 5000, () => {
        console.log('Server running on port 5000');
    });
};

startServer();

