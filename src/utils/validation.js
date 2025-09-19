const validator = require("validator");

const validateSignupData = (req) => {
  const { userName, password } = req.body;

  if (!userName || !password) {
    throw new Error("Please send all required fields");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("Please enter a strong password");
  }
};

module.exports = { validateSignupData };
