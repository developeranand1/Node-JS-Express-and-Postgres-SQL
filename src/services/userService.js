const userModel = require('../models/userModel');

const bcrypt = require('bcrypt');

const createUser = async (name, email, password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    return await userModel.createUser(name, email, hashedPassword);
};

const getAllUsers = async () => {
    return await userModel.getAllUsers();
};

const getUserById = async (id) => {
    return await userModel.getUserById(id);
};

const updateUser = async (id, name, email) => {
    return await userModel.updateUser(id, name, email);
};

const deleteUser = async (id) => {
    return await userModel.deleteUser(id);
};

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    getUserByEmail: userModel.getUserByEmail,
    updateUser,
    deleteUser
};
