const jwt = require('jsonwebtoken');
const User = require('../models/User');

async function verifyToken(req, res, next) {
    console.log('token verification started...');
    //taking token id  from cookies
    const token = req.cookies?.token;

    if (!token) return res.status(401).json({ message: "No token" });

    try {
        const verifies = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // { id, role }
        next();
    } catch {
        res.status(400).json({ message: "Invalid token" });
    }
     
}

module.exports = verifyToken;