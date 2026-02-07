// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  email: String,
  firstName: String,
  lastName: String,
  birthdate: Date,
  gender: String,
  favoriteGenres: String
});

       module.exports = mongoose.model('User', userSchema);
