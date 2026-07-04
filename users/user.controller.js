const { Router } = require("express");
const UserService = require("./user.service");
const isAuthMiddleware = require("../middlewares/is-auth.middleware");

const userRouter2 = new Router();

userRouter2.get("/", async (req, res) => {
    let users = await UserService.getAllUsers2(req.query);
    res.json(users);
});

userRouter2.get('/:id', async (req, res) => {
    const user = await UserService.getUserById2(req.params.id);
    if (!user) {
        return res.status(404).json({ message: "user not found" });
    }
    res.json(user);
});

userRouter2.delete('/:id', isAuthMiddleware, async (req, res) => {
    if (req.user.id !== req.params.id) {
        return res.status(403).json({ message: "Forbidden: You can only delete your own account" });
    }

    const deletedUser = await UserService.deleteUserById2(req.params.id);
    if (!deletedUser) {
        return res.status(404).json({ message: "user not found" });
    }

    res.json({ success: true, data: deletedUser });
});

module.exports = userRouter2;