require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')
const schemeRoutes = require('./routes/schemeRoutes')

const app = express()
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

app.get('/', (_req, res) => res.send('Forgotten Government Scheme Portal backend is running.'))
app.use('/api/schemes', schemeRoutes)

const PORT = process.env.PORT || 5000
connectDB()
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
