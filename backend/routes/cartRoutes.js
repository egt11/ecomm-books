import express from 'express'
import { verifyToken } from '../middleware/tokenMiddleware.js'
import { addToCart } from '../controllers/cartController.js'

const router = express.Router()

router.post('/', verifyToken, addToCart)

export default router