const { z } = require("zod");

const createPostSchema = z.object({
    body: z.object({
        title: z.string().min(3, "Title must be at least 3 characters long"),
        content: z.string().min(5, "Content must be at least 5 characters long")
    })
});

module.exports = { createPostSchema };