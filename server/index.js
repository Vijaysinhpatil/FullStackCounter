import express from 'express';
import counterRoute from './routes/counter.js'
import mongoose from 'mongoose';
const app = express();

import dotenv from 'dotenv'
dotenv.config();


app.use(express.json())

mongoose.connect(process.env.MONGO_URI , {useNewUrlParser : true , useUnifiedTopology : true})
.then(() => {
    console.log("Database Connected")
})
.catch((err) => { 
    console.log("Database Is not connected",err);
})


app.get('/' , ( req , res) => {
  
    res.send("API Is Running")
})

app.use('/api/counter' , counterRoute)


PORT = process.env.PORT || 8082;

app.listen(PORT , () => {

    console.log("Server Connected");
    
})