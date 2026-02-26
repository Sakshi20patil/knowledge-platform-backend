const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = function(req, res, next) {
    const authHeader = req.header('Authorization');

    if (!authHeader) {
        return res.status(401).json({ message: 'Access Denied: No token provided' });
    }

    const token = authHeader.split(' ')[1]; // Bearer <token>
    if (!token) return res.status(401).json({ message: 'Access Denied: Token missing' });

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified; // store decoded info (like user id)
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
};