require('dotenv').config();
const express = require('express');
const dbConnect = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const summaryRoutes = require('./routes/summaryRoutes');


const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json())

dbConnect();

app.use('/api/auth', authRoutes);
app.use('/api/transaction', transactionRoutes);
app.use('/api/summary', summaryRoutes);
app.listen(PORT, () => {
    console.log(`server running at port ${PORT}`);
})