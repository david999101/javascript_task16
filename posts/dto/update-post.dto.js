const { z } = require("zod");

const updatePostSchema = z.object({
    body: z.object({
        title: z.string().min(3).optional(),
        content: z.string().min(5).optional()
    })
});

module.exports = { updatePostSchema };