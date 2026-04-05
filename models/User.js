const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: {
    type: String,
    enum: ['admin', 'analyst', 'user'],
    default: 'user'
  },
  status: {
    type: Boolean,
    default: true
  },
});

const User = mongoose.model('User', userSchema);
module.exports = User;