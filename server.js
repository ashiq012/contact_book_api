import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'express';
import router from './routes/userRoutes.js';
import contactRoute from './routes/contactRoute.js'
import { config } from 'dotenv';

const app = express();
app.use(express.json());
app.use(bodyParser.json());

//.env setup
config({path:".env"}) 

app.use('/api/user',router)
app.use('/api/contact',contactRoute)
// MongoDB connection
mongoose.connect(process.env.MONGODB_URL)
.then(()=>{
    console.log("Database connected");
})
.catch((er) => console.log(er.message));

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
})