// models/User.js
const mongoose = require('mongoose');

// const addressSchema = new mongoose.Schema({
//   fullName: { type: String, required: true },
//   mobile: { type: String, required: true },
//   addressLine1: { type: String, required: true },
//   addressLine2: String,
//   city: { type: String, required: true },
//   state: { type: String, required: true },
//   pincode: { type: String, required: true },
//   landmark: String,
//   isDefault: { type: Boolean, default: false }
// });

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  otp: { type: String},
  otpExpires: {type: Date },
  isVerified: { type: Boolean, default: false },
//   addresses: [addressSchema],  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);