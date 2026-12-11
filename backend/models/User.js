const mongoose = require('mongoose')
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  age: Number,
  occupation: String,
  annualIncome: Number,
  state: String
}, { timestamps: true })
module.exports = mongoose.models.User || mongoose.model('User', userSchema)
