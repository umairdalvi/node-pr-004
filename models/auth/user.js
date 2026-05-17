const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, required: true, default: 'admin' },
  name: { type: String },
  avatar: { type: String },
  location: { type: String },
  bio: { type: String },
  phone: { type: Number, unique: true }
});

module.exports = mongoose.model('User', userSchema, 'users');
