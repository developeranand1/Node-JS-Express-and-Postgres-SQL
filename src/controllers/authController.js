const userService = require('../services/userService');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Basic validation
        if (!name || !email || !password) {
            return res.status(400).json({ msg: "Please enter all fields" });
        }

        // Check if user exists
        const exitingUser = await userService.getUserByEmail(email);
        if (exitingUser) {
            return res.status(400).json({ msg: "User already exists" });
        }

        const user = await userService.createUser(name, email, password);

        // Generate Token
        // Using a default secret if not provided in env for dev purposes, but ideally should be in env
        const secret = process.env.JWT_SECRET || 'your_jwt_secret';
        const token = jwt.sign({ id: user.id }, secret, { expiresIn: 3600 });

        res.status(201).json({
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Basic validation
        if (!email || !password) {
            return res.status(400).json({ msg: "Please enter all fields" });
        }

        // Check for user
        const user = await userService.getUserByEmail(email);
        if (!user) {
            return res.status(400).json({ msg: "User does not exist" });
        }

        // Validate password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: "Invalid credentials" });
        }

        // Generate Token
        const secret = process.env.JWT_SECRET || 'your_jwt_secret';
        const token = jwt.sign({ id: user.id }, secret, { expiresIn: 3600 });

        res.json({
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

module.exports = {
    register,
    login
};
