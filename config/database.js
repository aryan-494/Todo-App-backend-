const mongoose = require('mongoose');

require('dotenv').config();

const dbconnect = ()=>{
    mongoose.connect(process.env.DATABASE_URL,{
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })

    .then(()=>{
        console.log('Database connected successfully');
    })

    .catch((err)=>{
        console.log('Database connection error:');
        console.log(err.massage);
        // If there is an error in connecting to the database, we exit the process with failure
        process.exit(1);
    })

}

module.exports = dbconnect;
