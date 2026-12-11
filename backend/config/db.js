const mongoose = require('mongoose')
module.exports = async function connectDB() {
  if (!process.env.MONGO_URI) {
    console.warn('MONGO_URI is not set. Database features will be unavailable; demo API still runs.')
    return
  }
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected')
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
  }
}
