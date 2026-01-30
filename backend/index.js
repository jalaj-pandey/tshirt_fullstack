const express = require('express')
const app  = express()
require('dotenv').config();
const cors = require('cors');
const { connectDB } = require('./config/connectDB');

const AllRoutes = require('./routes')


app.use(express.json())


const corsOptions = {
  origin: '*',  // Allow requests from your frontend
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  allowedHeaders: ['Content-Type', 'Authorization'],  // Specify allowed headers
  credentials: true  // Allow cookies if needed
};

app.use(cors(corsOptions));


app.get('/',(request,response) =>{
    response.send('T shirt api is working . .....!')
})

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong. Please try again later.',
    });
});

app.use('/api', AllRoutes)

connectDB()
app.listen(process.env.PORT, ()=>{
  console.log(`Node API is running on port ${process.env.PORT}`);
})