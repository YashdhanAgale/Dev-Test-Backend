const express = require("express");
const Question = require("../models/question");
const router = express.Router();

// Get all questions
router.get("/", async (req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Submit answers (check score)
router.post("/submit", async (req, res) => {
  try {
    const { answers } = req.body;

    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({ message: "Answers must be an array" });
    }

    let score = 0;
    const results = [];

    for (const ans of answers) {
      const question = await Question.findById(ans.id);

      if (!question) {
        results.push({
          id: ans.id,
          correct: false,
          error: "Question not found",
        });
        continue;
      }

      const isCorrect =
        ans.userAnswer.trim().toLowerCase() ===
        question.correct.trim().toLowerCase();

      if (isCorrect) score++;

      results.push({
        id: ans.id,
        userAnswer: ans.userAnswer,
        correctAnswer: question.correct,
        correct: isCorrect,
      });
    }

    res.json({ score, total: answers.length, results });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
