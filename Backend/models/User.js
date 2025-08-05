// models/User.js
const mongoose = require('mongoose');
const {Schema} = mongoose;
const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true // Field is required
    },
    email: {
        type: String,
        required: true,
        unique: true // Ensures uniqueness of the email field
    },
    password: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now // Default value for the date field
    }
});

const User = mongoose.model('user', UserSchema);
module.exports = User;
