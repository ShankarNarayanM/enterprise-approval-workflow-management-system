const User = require('../models/User');
const registerUser = async (userData) => {
    const user = await User.create(userData);
    return await user.save({validateBeforeSave: false});
}

module.exports = {registerUser};