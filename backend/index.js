require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/user_routes');

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// --- USERS ROUTE ---
app.use('/api/users', userRoutes);

connectDB();

app.listen(port, () => console.log(`🚀 Server running on port ${port}`));
