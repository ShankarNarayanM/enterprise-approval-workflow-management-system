//require -> import a module
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

//create an express app
dotenv.config();
const app = express(); 

app.use(express.json());

app.get('/health',(req, res) => {
    res.send('Server is up and running healthy');
});

app.use("/api", userRoutes);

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



