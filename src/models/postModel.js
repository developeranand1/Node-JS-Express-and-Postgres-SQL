const pool = require('../config/db');

// Create Table Logic
const createTable = async () => {
    const query = `
    CREATE TABLE IF NOT EXISTS posts (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        content TEXT NOT NULL,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    `;
    try {
        await pool.query(query);
        console.log("Table 'posts' created or already exists.");
    } catch (err) {
        console.error("Error creating table 'posts':", err);
    }
};

const createPost = async (title, content, userId) => {
    const result = await pool.query(
        'INSERT INTO posts (title, content, user_id) VALUES ($1, $2, $3) RETURNING *',
        [title, content, userId]
    );
    return result.rows[0];
};

const getAllPosts = async () => {
    const query = `
        SELECT p.*, u.name as user_name, u.email as user_email 
        FROM posts p
        JOIN users u ON p.user_id = u.id
    `;
    const result = await pool.query(query);
    return result.rows;
};

const getPostById = async (id) => {
    const result = await pool.query('SELECT p.*, u.name as user_name, u.email as user_email FROM posts p JOIN users u ON p.user_id = u.id WHERE p.id = $1', [id]);
    return result.rows[0];
};

const updatePost = async (id, title, content) => {
    const result = await pool.query(
        'UPDATE posts SET title = $1, content = $2 WHERE id = $3 RETURNING *',
        [title, content, id]
    );
    return result.rows[0];
};

const deletePost = async (id) => {
    const result = await pool.query('DELETE FROM posts WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
};

module.exports = {
    createTable,
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost
};
