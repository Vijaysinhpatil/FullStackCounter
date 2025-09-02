import express, { Router } from 'express'
import counter from './models/counter.js'

const route = express.Router();
route.get('/' , async(req , res) => {

     const counter = await counter.findOne();
     res.json(counter);
})

route.post('/update' , async(req , res) => {

    const {count , darkMode} = req.body;
    let counter = await count.findOne();
    if(!count) counter = new counter();
    counter.count = count;
    counter.darkMode = darkMode;
    await counter.save();
    res.json(counter)
})
export default counter;