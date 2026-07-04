const { Router } = require("express");
const PostService = require("./post.service");
const isAuthMiddleware = require("../middlewares/is-auth.middleware");
const validate = require("../middlewares/validate");
const { createPostSchema } = require("./dto/create-post.dto");
const { updatePostSchema } = require("./dto/update-post.dto");

const postRouter = new Router();


postRouter.use(isAuthMiddleware);


postRouter.get("/", async (req, res) => {
    const posts = await PostService.getAllPosts();
    res.json(posts);
});


postRouter.get("/:id", async (req, res) => {
    const post = await PostService.getPostById(req.params.id);
    if (!post) {
        return res.status(404).json({ message: "Blog not found" });
    }
    res.json(post);
});


postRouter.post("/", validate(createPostSchema), async (req, res) => {
    const newPost = await PostService.createPost(req.body, req.user.id);
    res.status(201).json({ success: true, data: newPost });
});


postRouter.put("/:id", validate(updatePostSchema), async (req, res) => {
    const post = await PostService.getPostById(req.params.id);
    if (!post) {
        return res.status(404).json({ message: "Blog not found" });
    }

    if (post.author._id.toString() !== req.user.id) {
        return res.status(403).json({ message: "Forbidden: You can only update your own blogs" });
    }

    const updatedPost = await PostService.updatePostById(req.params.id, req.body);
    res.json({ success: true, data: updatedPost });
});

postRouter.delete("/:id", async (req, res) => {
    const post = await PostService.getPostById(req.params.id);
    if (!post) {
        return res.status(404).json({ message: "Blog not found" });
    }

    if (post.author._id.toString() !== req.user.id) {
        return res.status(403).json({ message: "Forbidden: You can only delete your own blogs" });
    }

    const deletedPost = await PostService.deletePostById(req.params.id, req.user.id);
    res.json({ success: true, data: deletedPost });
});

module.exports = postRouter;