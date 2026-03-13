import express from 'express'
import { verifyToken } from '../middleware/tokenMiddleware.js'
import { addToCart, deleteFromCart, editItemFromCart } from '../controllers/cartController.js'

const router = express.Router()

router.post('/', verifyToken, addToCart)
router.put('/items/:id', verifyToken, editItemFromCart)
router.delete('/items/:id', verifyToken, deleteFromCart)

export default router