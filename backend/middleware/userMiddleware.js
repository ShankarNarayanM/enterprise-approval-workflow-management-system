const {ROLES} = require('../models/constants');

const validateUser = (req, res, next) => {
    const { name, email,passwordHash, role } = req.body;

    if (!name || !email || !passwordHash) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format" });
    }

    if (passwordHash.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }

    if(role && !ROLES.includes(role)) {
        return res.status(400).json({ message: `Invalid role. Allowed roles are: ${ROLES.join(', ')}` });
    }

    next();
}

module.exports = validateUser;