const postModel = require("./post.model");
const userModel = require("../users/user.model");

exports.getAllPosts = async () => {
    return await postModel.find().populate('author', 'fullName email');
};

exports.getPostById = async (id) => {
    return await postModel.findById(id).populate('author', 'fullName email');
};

exports.createPost = async (body, authorId) => {
    const newPost = await postModel.create({
        ...body,
        author: authorId 
    });

    await userModel.findByIdAndUpdate(authorId, {
        $push: { blogs: newPost._id }
    });

    return newPost;
};

exports.updatePostById = async (id, body) => {
    return await postModel.findByIdAndUpdate(id, body, { new: true });
};

exports.deletePostById = async (id, authorId) => {
    const deletedPost = await postModel.findByIdAndDelete(id);
    if (!deletedPost) return null;

    await userModel.findByIdAndUpdate(authorId, {
        $pull: { blogs: id }
    });

    return deletedPost;
};