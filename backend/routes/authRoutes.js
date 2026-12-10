const express = require("express");
const router = express.Router();
const {registerUserController, loginController } = require("../controller/authController");
const {protect} = require('../middleware/authMiddleware')

router.post("/register", registerUserController);
router.post("/login", loginController);
router.get('/only-me',protect,(req, res)=> res.status(200).json({message: "Welcome to Dashboard"}))

module.exports = router;
