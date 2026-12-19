const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    maths: {
        type: Number,
        required: true
    },
    science: {
        type: Number,
        required: true
    },
    english: {
        type: Number,
        required: true
    },
    average: {
        type: Number,
        required: true
    },
    grade: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);