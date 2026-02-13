const postService = require('../services/postService');
const AppError = require('../utils/AppError');

const createPost = async (req, res, next) => {
    try {
        const { title, content, user_id } = req.body;
        if (!user_id) {
            return next(new AppError('User ID is required to create a post', 400));
        }
        const post = await postService.createPost(title, content, user_id);
        res.status(201).json(post);
    } catch (err) {
        next(err);
    }
};

const getAllPosts = async (req, res, next) => {
    try {
        const posts = await postService.getAllPosts();
        res.json(posts);
    } catch (err) {
        next(err);
    }
};

const getPostById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const post = await postService.getPostById(id);

        if (!post) {
            return next(new AppError('Post not found', 404));
        }

        res.json(post);
    } catch (err) {
        next(err);
    }
};

const updatePost = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;
        const post = await postService.updatePost(id, title, content);

        if (!post) {
            return next(new AppError('Post not found', 404));
        }

        res.json(post);
    } catch (err) {
        next(err);
    }
};

const deletePost = async (req, res, next) => {
    try {
        const { id } = req.params;
        const post = await postService.deletePost(id);

        if (!post) {
            return next(new AppError('Post not found', 404));
        }

        res.json({ msg: "Post deleted successfully" });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost
};
