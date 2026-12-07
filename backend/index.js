//require -> import a module
const express = require("express");
const dotenv = require("dotenv");
//create an express app
dotenv.config();
const app = express(); 


app.get('/health',(req, res) => {
    res.send('Server is up and running healthy');
});

const PORT = process.env.PORT || 3000; 

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})



