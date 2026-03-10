import { getUserByEmail, registerUser } from "../models/userModel.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

export const register = async (req, res) => {
    const { firstName, lastName, email, password, confirmPassword } = req.body

    if (!firstName || !lastName || !email || !password || !confirmPassword) return res.status(400).json({ message: 'All fields are required.' })

    if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters long.' })

    if (password !== confirmPassword) return res.status(400).json({ message: 'Passwords do not match.' })

    const hash = await bcrypt.hash(password, 10)

    try {
        const rows = await getUserByEmail(email)
        if (rows) return res.status(409).json({ message: 'Email already exists.' })

        registerUser(firstName, lastName, email, hash)

        return res.json({ message: "User successfully registered!" })
    } catch (error) {
        console.log(error)
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) return res.status(400).json({ message: 'All fields are required' })

    try {
        const user = await getUserByEmail(email)
        if (!user) return res.status(404).json({ message: 'Invalid credentials' })

        const isPasswordMatch = await bcrypt.compare(password, user.password)
        if (!isPasswordMatch) return res.status(404).json({ message: 'Invalid credentials' })

        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_STRING, { expiresIn: '1d' })

        return res.status(200).json({ token })
    } catch (error) {
        console.log(error)
    }
}