const { z } = require("zod");

const signUpSchema = z.object({
    body: z.object({
        fullName: z.string().min(2, "Name too short"),
        email: z.string().email("Invalid email address"),
        password: z.string().min(6, "Password must be at least 6 characters"),
        birthDate: z.string().transform((val) => new Date(val))
    })
});

module.exports = { signUpSchema };