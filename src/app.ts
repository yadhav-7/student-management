import express from 'express';

import path from 'path';

import connectDB from './config/db';

import route from './routes/studentRoutes';

const app = express();

app.use(express.json());

app.use(express.urlencoded({extended: true}));

connectDB();

app.set('view engine', 'ejs');

app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, "public")));

app.get('/',(req,res)=>{
    res.redirect('/students');
})
app.use("/students",route);

export default app;