import { getAllUsers, getOneUser, addOneUser, deleteOneUser, editOneUser, checkDuplicateEmail } from "../models/userModel.js";
import { getUserByEmail } from "../models/authModel.js";
import bcrypt from 'bcrypt'
import { addOneOrder, getAllUserOrders } from "../models/orderModel.js";
import { getOrderProducts } from "../models/productModel.js";
import { deleteOneCart }from "../models/cartModel.js";

export const getUsers = async (req, res) => {
    try {
        const users = await getAllUsers()

        return res.status(200).json({ users })
    } catch (error) {
        console.log(error)
    }
}

export const getUserById = async (req, res) => {
    const userId = Number(req.params.id)
    const sessionId = req.user.id
    const role = req.user.role

    try {
        const storedUser = await getOneUser(userId)
        if (!storedUser) return res.status(404).json({ message: 'User not found.' })
        if (sessionId !== storedUser.id && role !== 'admin') return res.status(400).json({ message: 'Wrong user.' })

        const user = {
            id: storedUser.id,
            firstName: storedUser.firstname,
            lastName: storedUser.lastname,
            email: storedUser.email,
            role: storedUser.role
        }

        return res.status(200).json({ user })
    } catch (error) {
        console.log(error)
    }
}

export const addUser = async (req, res) => {
    const { firstName, lastName, email, password, confirmPassword, role } = req.body

    if (!firstName || !lastName || !email || !password || !confirmPassword || !role) return res.status(400).json({ message: 'All fields are required.' })

    if (password !== confirmPassword) return res.status(400).json({ message: 'Passwords do not match.' })

    if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters long.' })

    const hash = await bcrypt.hash(password, 10)

    try {
        const existingEmail = await getUserByEmail(email)
        if (existingEmail) return res.status(409).json({ message: 'Email already exists.' })

        const newUser = {
            firstName,
            lastName,
            email,
            password: hash,
            role
        }

        const result = await addOneUser(newUser)
        if (result < 1) return res.status(400).json({ message: 'Error adding new user.' })

        return res.status(201).json({ message: 'User added successfully.' })
    } catch (error) {
        console.log(error)
    }
}

export const editUser = async (req, res) => {
    const userId = req.params.id
    const { firstName, lastName, email, password, confirmPassword, role } = req.body

    if (!firstName || !lastName || !email || !password || !confirmPassword || !role) return res.status(400).json({ message: 'All fields are required.' })

    if (password !== confirmPassword) return res.status(400).json({ message: 'Passwords do not match.' })

    if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters long.' })

    const hash = await bcrypt.hash(password, 10)

    try {
        const existingEmail = await checkDuplicateEmail(email, userId)
        if (existingEmail) return res.status(409).json({ message: 'Email already exists.' })

        const editedUser = {
            firstName,
            lastName,
            email,
            password: hash,
            role,
            id: userId
        }

        const result = await editOneUser(editedUser)
        if (result < 1) return res.status(400).json({ message: 'Error editing user' })

        return res.status(200).json({ message: 'User edited successfully' })
    } catch (error) {
        console.log(error)
    }
}

export const deleteUser = async (req, res) => {
    const userId = req.params.id

    try {
        const result = await deleteOneUser(userId)
        if (result < 1) return res.status(400).json({ message: 'Failed to delete user.' })

        return res.status(200).json({ message: 'User deleted successfully.' })
    } catch (error) {
        console.log(error)
    }
}

export const getUserOrder = async (req, res) => {
    const userId = req.user.id
    const paramsId = Number(req.params.id)

    if (userId !== paramsId) return res.status(400).json({ message: 'Wrong user.' })

    try {
        const orders = await getAllUserOrders(userId)

        return res.status(200).json({ orders })
    } catch (error) {
        console.log(error)
    }
}

export const checkoutItems = async (req, res) => {
    const userId = req.user.id
    const { items, address } = req.body
    const paramsId = Number(req.params.id)

    if (userId !== paramsId) return res.status(400).json({ message: 'Wrong user.' })

    let totalPrice = 0
    const shipping = 40

    const ids = items.map(item => item.id)
    const placeholders = ids.map(() => '?').join(",")

    const products = await getOrderProducts(ids, placeholders)
    const productStocks = products.map(product => product.stock)

    for (let i = 0; i < productStocks.length; i++) {
        if (productStocks[i] >= items[i].quantity) {
            continue
        } else {
            return res.status(400).json({ message: `Item ${items[i].id}'s quantity is greater than item stock.` })
        }
    }
    items.forEach(item => {
        totalPrice += (item.price * item.quantity)
    })
    totalPrice += shipping

    try {
        await addOneOrder(userId, address, totalPrice, items)

        await deleteOneCart(userId)

        return res.status(201).json({ message: 'Order placed successfully.' })
    } catch (error) {
        console.log(error)
    }
}