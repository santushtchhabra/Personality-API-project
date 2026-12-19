const Student = require("../models/Student");
const GradeRange = require("../models/GradeRange");
const PersonalityTrait = require("../models/PersonalityTrait");

const createStudent = async (req, res) => {
    try {
        const { name, maths, science, english } = req.body;

        // 1. Validate input
        if (
            typeof name !== "string" ||
            !name.trim() ||
            maths === undefined ||
            science === undefined ||
            english === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // 2. Validate marks
        const marks = [maths, science, english];

        if (!marks.every(mark =>
            Number.isInteger(mark) &&
            mark >= 0 &&
            mark <= 100
        )) {
            return res.status(400).json({
                success: false,
                message: "Marks must be between 0 and 100"
            });
        }

        // 3. Calculate average
        const average = (maths + science + english) / 3;

        // 4. Find grade from database
        const gradeData = await GradeRange.findOne({
            minMarks: { $lte: average },
            maxMarks: { $gt: average }
        });

        if (!gradeData) {
            return res.status(404).json({
                success: false,
                message: "Grade not found"
            });
        }

        const grade = gradeData.grade;

        // 5. Convert grade into rank
        const gradeRank = {
            A: 4,
            B: 3,
            C: 2,
            D: 1
        };

        // 6. Find personality
        const personalityData = await PersonalityTrait.findOne({
            minGrade: { $lte: gradeRank[grade] },
            maxGrade: { $gt: gradeRank[grade] }
        });

        if (!personalityData) {
            return res.status(404).json({
                success: false,
                message: "Personality not found"
            });
        }

        // 7. Save student
        const student = await Student.create({
            name: name.trim(),
            maths,
            science,
            english,
            average: Number(average.toFixed(2)),
            grade
        });

        // 8. Send response
        res.status(201).json({
            success: true,
            message: "Personality identified successfully",
            data: {
                studentId: student._id,
                name: student.name,
                marks: {
                    maths,
                    science,
                    english
                },
                average: student.average,
                grade,
                personality: personalityData.trait
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = { createStudent };