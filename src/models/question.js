const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  wrong: {
    type: String,
    required: true,
  },
  correct: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Question", questionSchema);
