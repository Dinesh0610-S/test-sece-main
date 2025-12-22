const rateLimit = require('express-rate-limit');
const jwt = require('jsonwebtoken');

const createUserBasedRateLimit = () => {
    const authenticatedLimiter = rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 100,
        message: { error: 'Too many requests from authenticated user' }
    });

    const unauthenticatedLimiter = rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 20,
        message: { error: 'Too many requests from unauthenticated user' }
    });

    return (req, res, next) => {
        const token = req.headers['authorization']?.split(' ')[1];
        let isAuthenticated = false;

        if (token) {
            try {
                jwt.verify(token, process.env.JWT_SECRET);
                isAuthenticated = true;
            } catch (error) {
                isAuthenticated = false;
            }
        }

        if (isAuthenticated) {
            authenticatedLimiter(req, res, next);
        } else {
            unauthenticatedLimiter(req, res, next);
        }
    };
};

module.exports = createUserBasedRateLimit();