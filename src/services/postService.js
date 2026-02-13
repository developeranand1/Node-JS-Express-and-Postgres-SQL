const postModel = require('../models/postModel');

const createPost = async (title, content, userId) => {
    return await postModel.createPost(title, content, userId);
};

const getAllPosts = async () => {
    return await postModel.getAllPosts();
};

const getPostById = async (id) => {
    return await postModel.getPostById(id);
};

const updatePost = async (id, title, content) => {
    return await postModel.updatePost(id, title, content);
};

const deletePost = async (id) => {
    return await postModel.deletePost(id);
};

module.exports = {
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost
};
