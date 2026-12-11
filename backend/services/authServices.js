const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const RevokedToken = require('../models/RevokedToken')
const AuditLog = require('../models/AuditLog')
const crypto = require('crypto');

const registerUser = async (userData) => {

    const {name, email, passwordHash, role} = userData

    if(!name || !email || !passwordHash || !role)
    {
        const err = new Error('Bad request: All fields required')
        err.statusCode = 400
        throw err;
    }

    if(passwordHash.length < 6)
    {
        const err = new Error('Bad request: Password length should be minimum of 6 character')
        err.statusCode = 400
        throw err;
    }

    const existingUser = await User.findOne({email: email.toLowerCase().trim()})

    if(existingUser)
    {
        const err = new Error('Bad request: User email already exist');
        err.statusCode = 400;
        throw err;
    }

    const salt = await bcrypt.genSalt(10);
    userData.passwordHash = await bcrypt.hash(passwordHash, salt) 
    
    const user = await User.create({
        name: name.trim(),
        email: email.toLowerCase().trim(),
        passwordHash: userData.passwordHash,
        role: role.trim() || 'USER'
    });

    await AuditLog.create({
       action: 'USER_REGISTERED',
    actor: {
      userId: user._id,
      email: user.email,
      role: user.role,
    },
    entityType: 'USER',
    entityId: user._id.toString()
    })
    return {message: 'User registered successfully', user:{name: user.name,email: user.email, role: user.role}};
}

const loginUser = async (userData) => {
    const {email, passwordHash} = userData;
    const user = await User.findOne({email: email.toLowerCase().trim()})
                       .select('+passwordHash')
    if(!user)
    {
        throw new Error('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(passwordHash, user.passwordHash);
    
    if(!isMatch)
    {
        await AuditLog.create({
            action: 'FAILED_LOGIN_ATTEMPT',
            actor: {email: user.email, role: user.role},
            entityType: 'AUTH',
            entityId: user._id.toString(),
            details:{message: "Invalid credentials."}
        })
        const err = new Error('Invalid email or password');
        err.statusCode = 401
        throw err;
    }

    if(!user.active)
    {
        const err = new Error('User account is deactivated. Contact Administrator');
        err.statusCode = 403
        throw err
    }

    user.lastLoginAt = new Date();
    await user.save();

    const jti = crypto.randomUUID(); //random string

    const token = jwt.sign({id: user._id, role:user.role, jti},
                            process.env.JWT_SECRET,
                            {expiresIn: process.env.JWT_EXPIRY_DATE})

    await AuditLog.create({
        action: 'LOGIN_SUCCESS',
        actor: {email: user.email, role: user.role},
        entityType: 'AUTH',
        entityId: user._id.toString()
    })
    return {message:"Login successful", token, user:{id: user._id, name: user.name, role: user.role}};
}

const logoutUser = async (userData, token) => {
    if(!token || !userData)
    {
        const err = new Error('Bad request: Token and user data required')
        err.statusCode = 400
        throw err
    }

    if(token?.jti && token?.exp)
    {
        await RevokedToken.create({
            jti: token.jti,
            userId: userData._id,
            revokedAt: new Date(),
            expiresAt: new Date(token.exp * 1000),
        })

        await AuditLog.create({
            action: 'LOGOUT_SUCCESS',
            actor: {email: userData.email, role: userData.role},
            entityType: 'AUTH',
            entityId: userData._id.toString()
        })
    }
}


module.exports = {registerUser, loginUser, logoutUser};