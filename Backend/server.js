
import express from 'express'
import cors from 'cors'
import 'dotenv/config'

import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'

import adminRouter from './routes/adminRoute.js'
import doctorRouter from './routes/doctorRoute.js'
import userRouter from './routes/userRoute.js'

// App configuration
const app = express()
const port = process.env.PORT || 4000

// Database and Cloudinary connection
connectDB()
connectCloudinary()

// CORS configuration
const corsOptions = {
    origin: [
        'https://care-connect-eight-flax.vercel.app',
        'http://localhost:5173'
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
        'Content-Type',
        'Authorization',
        'token'
    ],
    credentials: true
}

// Middlewares
app.use(cors(corsOptions))
app.use(express.json())

// API endpoints
app.use('/api/admin', adminRouter)
app.use('/api/doctor', doctorRouter)
app.use('/api/user', userRouter)

// Root endpoint
app.get('/', (req, res) => {
    res.send('API WORKING')
})

// Start server
app.listen(port, () => {
    console.log('Server Started', port)
})
