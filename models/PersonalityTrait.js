const mongoose = require("mongoose");

const personalityTraitSchema = new mongoose.Schema({
    minGrade: {
        type: Number,
        required: true
    },
    maxGrade: {
        type: Number,
        required: true
    },
    trait: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("PersonalityTrait", personalityTraitSchema);