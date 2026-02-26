const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
require('dotenv').config();

// Register
router.post('/register', async function(req, res) {
    try {
        const username = req.body.username;
        const email = req.body.email;
        const password = await bcrypt.hash(req.body.password, 10);

        const user = await User.create({ username, email, password });
        res.json(user);
    } catch(err) {
        res.status(400).json({ error: err.message });
    }
});

// Login
router.post('/login', async function(req, res) {
    const email = req.body.email;
    const password = req.body.password;

    const user = await User.findOne({ where: { email } });
    if(!user) return res.status(400).json({ message: 'Invalid Credentials' });

    const valid = await bcrypt.compare(password, user.password);
    if(!valid) return res.status(400).json({ message: 'Invalid Credentials' });

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
});

module.exports = router;