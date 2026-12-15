//require -> import a module
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const cookieParser = require('cookie-parser');
const errorHandler = require('./middleware/errorMiddleware');
const requestRoutes = require("./routes/requestRoutes");
const cors = require('cors');

//create an express app
dotenv.config();

const app = express(); 
app.use(cors({
    origin: 'http://localhost:5173/',
    credentials: true
}))
app.use(express.json());
app.use(cookieParser());

app.get('/health',(req, res) => {
    res.send('Server is up and running healthy');
});

app.use("/api/auth", authRoutes);
app.use("/api/request", requestRoutes);

app.use(errorHandler);
const PORT = process.env.PORT || 3000; 

const startServer = async () => {
    try{
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }
    catch(err)
    {
        console.log(err);
    }
}

startServer();



