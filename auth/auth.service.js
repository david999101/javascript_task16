const userModel = require("../users/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.signUp = async (body) => {
  const { fullName, email, password, birthDate } = body;

  const existingUser = await userModel.findOne({ email });
  if (existingUser) {
    throw new Error("Email already in use");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await userModel.create({
    fullName,
    email,
    password: hashedPassword,
    birthDate,
  });

  return newUser;
};

exports.signIn = async (body) => {
  const { email, password } = body;

  const user = await userModel.findOne({ email }).select("+password");
  if (!user) {
    return null;
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.password);
  if (!isPasswordCorrect) {
    return null;
  }

  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "24h" },
  );

  return { token, user };
};
