const express = require("express");
const mongoose = require("mongoose");

require("dotenv").config(); 

const authRouter = require("./auth/auth.controller");
const postRouter = require("./posts/post.controller");
const userRouter2 = require("./users/user.controller");

const app = express();
app.use(express.json());


const mongoUrl = process.env.MONGO_URL;

mongoose.connect(mongoUrl)
  .then(() => console.log("Connected to MongoDB successfully!"))
  .catch((err) => console.error("Database connection error:", err));

app.use("/auth", authRouter);
app.use("/posts", postRouter);
app.use("/users", userRouter2);


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});