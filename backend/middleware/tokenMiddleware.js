import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

export const verifyToken = (req, res, next) => {
    const header = req.headers.authorization
    if (!header) return res.status(400).json({ message: 'No token provided. Please log in first.' })

    const token = header.split(" ")[1]

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_STRING)
        if (!decodedToken) return res.status(400).json({ message: 'Invalid token provided.' })

        req.user = decodedToken
        next()
    } catch (error) {
        return res.status(401).json({message: 'Token is expired. Please log out and log in again.'})
    }
}

