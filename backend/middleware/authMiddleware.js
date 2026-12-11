const jwt = require('jsonwebtoken')
const User = require('../models/User');
const RevokedToken = require('../models/RevokedToken');

const protect = async (req, res, next) => {
    try{
        
        const token = req.cookies?.token || req.headers.authorization?.split(' ')[1];
        
        if(!token && !req.headers.authorization)
        {
            return res.status(401).json({message: 'Not authorized'})
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        if(decoded.jti)
        {
            const revokedToken = await RevokedToken.exists({ jti: decoded.jti });
            if (revokedToken) {
                return res.status(401).json({ message: 'Token has been revoked' });
            }
        }

        const user = await User.findById(decoded.id)
        
        if(!user)
        {
            return res.status(401).json({message:'User not found'});
        }

        if(!user.active)
        {
            return res.status(403).json({message: "User account is deactivated"});
        }

        req.tokenPayload = decoded;
        req.user = user
        return next();
    }
    catch(err)
    {
        return res.status(401).json({message: "Invalid token"})
    }
}

const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: 'You do not have permission to perform this action' });
        }
        next();
    }
}

module.exports = {protect, authorize}