const userServices = require('../services/userServices');

const registerUserController = async (req, res) => {
    try {
        const userData = await userServices.registerUser(req.body);
        res.status(201).json({ message: "User registered successfully", user: userData });
    } catch (error) {
        res.status(500).json({ message: "Error registering user", error: error.message });
    }
}

module.exports = registerUserController;