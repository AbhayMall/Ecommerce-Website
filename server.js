const express = require('express');
const colors = require('colors');
const dotenv = require('dotenv');
const morgan = require('morgan');
const connectDB = require('./config/db.js');
const authRoutes = require('./routes/authRoute.js')

//env config
dotenv.config();

//database connection
connectDB();

//rest object
const app = express();

//middlewares
app.use(express.json());
app.use(morgan("dev"));

//router
app.use("/api/v1/auth",authRoutes);


//rest api 
app.get("/",(req,res)=>{
    res.send("<h1>Welcome to ecommerce website</h1>")
});

//PORT
const PORT =process.env.PORT || 8080;

//run listen
app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}.`.bgCyan.white);
});

