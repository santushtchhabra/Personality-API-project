require("dotenv").config();
const mongoose = require("mongoose");

const GradeRange = require("./models/GradeRange");
const PersonalityTrait = require("./models/PersonalityTrait");

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        await GradeRange.deleteMany({});
        await PersonalityTrait.deleteMany({});

        await GradeRange.insertMany([
            { minMarks: 90, maxMarks: 101, grade: "A" },
            { minMarks: 75, maxMarks: 90, grade: "B" },
            { minMarks: 60, maxMarks: 75, grade: "C" },
            { minMarks: 0, maxMarks: 60, grade: "D" }
        ]);

        await PersonalityTrait.insertMany([
            { minGrade: 4, maxGrade: 5, trait: "Leader" },
            { minGrade: 3, maxGrade: 4, trait: "Creative" },
            { minGrade: 2, maxGrade: 3, trait: "Hardworking" },
            { minGrade: 1, maxGrade: 2, trait: "Needs Improvement" }
        ]);

        console.log("Seed data inserted successfully!");

        await mongoose.disconnect();

    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

seedData();