const { Router } = require("express");
const AuthService = require("./auth.service");
const validate = require("../middlewares/validate");
const { signUpSchema } = require("./dto/sign-up.dto");
const { signInSchema } = require("./dto/sign-in.dto");

const authRouter = new Router();

authRouter.post("/sign-up", validate(signUpSchema), async (req, res) => {
    try {
        const user = await AuthService.signUp(req.body);
        res.status(201).json({ success: true, data: user });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

authRouter.post("/sign-in", validate(signInSchema), async (req, res) => {
    const result = await AuthService.signIn(req.body);
    if (!result) {
        return res.status(401).json({ message: "Invalid email or password" });
    }
    res.json({ success: true, token: result.token, user: result.user });
});

module.exports = authRouter;