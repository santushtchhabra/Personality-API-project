const mongoose = require("mongoose");

const gradeRangeSchema = new mongoose.Schema({
    minMarks: {
        type: Number,
        required: true
    },
    maxMarks: {
        type: Number,
        required: true
    },
    grade: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("GradeRange", gradeRangeSchema);