const mongoose = require("mongoose");
require("dotenv").config();
const Question = require("./src/models/question");

const questionBank = [
  {
    wrong: "She dont have any idea how to fix it.",
    correct: "She doesn’t have any idea how to fix it.",
  },
  {
    wrong: "The dogs chased it's tail around in circles.",
    correct: "The dogs chased their tails around in circles.",
  },
  {
    wrong: "We should of gone to the store earlier.",
    correct: "We should have gone to the store earlier.",
  },
  {
    wrong: "He go to school every day.",
    correct: "He goes to school every day.",
  },
  {
    wrong: "They was playing football in the park.",
    correct: "They were playing football in the park.",
  },
  {
    wrong: "I didn’t knew the answer.",
    correct: "I didn’t know the answer.",
  },
  {
    wrong: "She have a beautiful house.",
    correct: "She has a beautiful house.",
  },
  {
    wrong: "We was waiting for the bus.",
    correct: "We were waiting for the bus.",
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.DB_CONNECTION);

    await Question.deleteMany(); // clear old ones
    await Question.insertMany(questionBank);

    console.log("Questions seeded successfully!");
    mongoose.connection.close();
  } catch (err) {
    console.error(err);
    mongoose.connection.close();
  }
};

seed();
