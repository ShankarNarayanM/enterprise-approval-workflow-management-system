const authServices = require('../services/authServices');

const registerUserController = async (req, res) => {
    try {
        const userData = await authServices.registerUser(req.body);
        res.status(201).json({ message: "User registered successfully", user: userData });
    } catch (error) {
        res.status(500).json({ message: "Error registering user", error: error.message });
    }
}

const loginController = async (req, res) => {
    result = await authServices.loginUser(req.body);
    return res.status(200).json(result);
}

module.exports = {registerUserController, loginController};