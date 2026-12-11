
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        match: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    },

    password: {
        type: String,
        required: true,
        minlength: 8,
        match: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?]).{8,}$/
    },

    age: {
        type: Number,
        required: true,
        validate: {
            validator: value => value > 18,
            message: "Age must be greater than 18"
        }
    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
