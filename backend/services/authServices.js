const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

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

    const salt = await bcrypt.genSalt(10);
    userData.passwordHash = await bcrypt.hash(passwordHash, salt) 
    
    const user = await User.create(userData);
    return await user.save({validateBeforeSave: false});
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
        throw new Error('Invalid email or password') 
    }

    const token = jwt.sign({id: user._id},
                            process.env.JWT_SECRET,
                            {expiresIn: process.env.JWT_EXPIRY_DATE})

    console.log(token);
    return {token, user: {name: user.name}};
}

module.exports = {registerUser, loginUser};