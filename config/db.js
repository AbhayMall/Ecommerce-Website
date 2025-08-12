const mongoose = require('mongoose');
const colors = require('colors');
const connectDB = async()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URL);
        console.log(`Database Connected Successfully on ${conn.connection.host}`.bgBlue.white);

    }
    catch(error){
        console.log(`Database not connected dur to ${error}`.bgRed.white);
    }
}
module.exports = connectDB;