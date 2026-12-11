const express = require("express");
const router = express.Router();
const {registerUserController, loginController, logoutController } = require("../controller/authController");
const {protect, authorize} = require('../middleware/authMiddleware')
const validateUser = require('../middleware/userMiddleware');

router.post("/register", validateUser, registerUserController);
router.post("/login", loginController);
router.post("/logout",protect, logoutController);
router.get('/only-me',protect,authorize('USER','REVIEWER','ADMIN'),(req, res)=> res.status(200).json({message: "Welcome to Dashboard"}))

module.exports = router;
