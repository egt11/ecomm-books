import express from 'express'
import { addUser, checkoutItems, deleteUser, editUser, getUserById, getUsers, getUserOrder } from '../controllers/userController.js'
import { verifyToken } from '../middleware/tokenMiddleware.js'
import { verifyAdminRole } from '../middleware/adminMiddleware.js'
import { addAddress, deleteAddress, editAddress, getUserAddresses } from '../controllers/addressController.js'
import { addToCart, deleteFromCart, editItemFromCart, getAllCartItems } from '../controllers/cartController.js'

const router = express.Router()

router.get('/', verifyToken, verifyAdminRole, getUsers)
router.post('/', verifyToken, verifyAdminRole, addUser)
router.put('/:id', verifyToken, verifyAdminRole, editUser)
router.delete('/:id', verifyToken, verifyAdminRole, deleteUser)
router.get('/:id', verifyToken, getUserById)

router.get('/:id/orders', verifyToken, getUserOrder)
router.post('/:id/orders', verifyToken, checkoutItems)

router.get('/:id/addresses', verifyToken, getUserAddresses)
router.post('/:id/addresses', verifyToken, addAddress)
router.put('/:id/addresses/:addressId', verifyToken, editAddress)
router.delete('/:id/addresses/:addressId', verifyToken, deleteAddress)

router.post('/:id/carts', verifyToken, addToCart)
router.put('/:id/carts', verifyToken, editItemFromCart)
router.delete('/:userId/carts/:productId', verifyToken, deleteFromCart)
router.get('/:id/carts', verifyToken, getAllCartItems)

export default router