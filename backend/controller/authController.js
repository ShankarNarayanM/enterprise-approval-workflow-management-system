const authServices = require('../services/authServices');


const sendTokenCookie = (res, token) => {
    res.cookie('token',token,{
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000 //1 day
    })
}

const registerUserController = async (req, res, next) => {
    try {
        const userData = await authServices.registerUser(req.body);
        res.status(201).json({ message: "User registered successfully", user: userData });
    } catch (error) {
        next(error);
    }
}

const loginController = async (req, res, next) => {
    try{
        result = await authServices.loginUser(req.body);
        sendTokenCookie(res, result.token);
        return res.status(200).json({
            message: "Login successful",
            user: result.user
        });
    }
    catch(error)
    {
        next(error)
    }
}

const logoutController = async(req, res, next) => {
    try{
        await authServices.logoutUser(req.user, req.tokenPayload);
        res.clearCookie('token',{
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
        })
        return res.status(200).json({message:"Logout successful"})
    }
    catch(error)
    {
        next(error)
    }

}

module.exports = {registerUserController, loginController, logoutController};