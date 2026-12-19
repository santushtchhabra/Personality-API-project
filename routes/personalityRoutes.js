const express = require("express");

const router = express.Router();

const {
    createStudent
} = require("../controllers/personalityController");

router.post("/identify", createStudent);

module.exports = router;