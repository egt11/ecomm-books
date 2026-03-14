import express from 'express'
import { verifyToken } from '../middleware/tokenMiddleware.js'
import { verifyAdminRole } from '../middleware/adminMiddleware.js'
import { deleteOrder, getOrders, updateOrderStatus } from '../controllers/orderController.js'

const router = express.Router()

router.get('/', verifyToken, verifyAdminRole, getOrders)
router.put('/:id', verifyToken, verifyAdminRole, updateOrderStatus)
router.delete('/:id', verifyToken, verifyAdminRole, deleteOrder)

export default router