const express= require("express");
const app= express();



// load config from the env file 
require("dotenv").config();
const PORT= process.env.PORT || 4000;

//middleware to parse json data
app.use(express.json());

// import routes for todo API 
const todoRoutes= require("./routes/todo");

//Mount the todo ASPI routes
// index.js
app.use("/api/v1", todoRoutes);


// Start the server
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});

// connect to the database 
const dbconnect= require("./config/Database");
dbconnect();

// default route
app.get("/",(req,res)=>{
    res.send(`<h1>This is HomePage Body</h1>`);
})
 