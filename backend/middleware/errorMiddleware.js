
const errorHandler = (err, req, res, next) => {
    let statusCode = res.statusCode ? res.statusCode : 500;
    let message = err.message? err.message : "Internal Server Error";

    if(err.code === 11000) {
        statusCode = 400;
        message = "Duplicate field value entered";
    }

    if(err.name === 'ValidationError') {
        statusCode = 400;
        message = Object.values(err.errors).map(val => val.message).join(', ');
    }

    if(err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError')
    {
        statusCode = 401;
        message = "Invalid token";
    }

    res.status(statusCode).json({ message });
}

module.exports = errorHandler;