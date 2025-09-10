import express from 'express';
import jwt from 'jsonwebtoken';
const userAuth = async (req, res, next) => {
    const {token} = req.cookies;
    if (!token) {
        return res.json({"success": false, "message": "Unauthorized: No token provided"});
    }
    try {
        const tokenDecoded = jwt.verify(token, process.env.JWT_SECRET);
        if (tokenDecoded.id) {
            req.userId = tokenDecoded.id;
            next();
        } else {
            return res.json({"success": false, "message": "Unauthorized: Invalid token"});
        }
        next();

    } catch (error) {
        res.json({"success": false, "message": error.message});
    }
}
export default userAuth;