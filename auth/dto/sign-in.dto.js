const { z } = require("zod");

const signInSchema = z.object({
    body: z.object({
        email: z.string().email("Invalid email address"),
        password: z.string().min(1, "Password is required")
    })
});

module.exports = { signInSchema };