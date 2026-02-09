import express from 'express';
import { ENV } from './config/env.js';
import { connnectDB } from './config/db.js';
import authRoutes from './routes/auth.route.js';
import messageRoute from './routes/message.route.js';
const app=express();
const PORT=ENV.PORT;
app.use('/api/auth',authRoutes)
app.use('/api/message',messageRoute)

app.listen(PORT,()=>{
    console.log(`server is running at port ${PORT}`);
    connnectDB();
})