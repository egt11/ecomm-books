import express from 'express'
import { addUser, deleteUser, editUser, getUserById, getUsers } from '../controllers/userController.js'
import { verifyToken } from '../middleware/tokenMiddleware.js'
import { verifyAdminRole } from '../middleware/adminMiddleware.js'

const router = express.Router()

router.get('/', verifyToken, verifyAdminRole, getUsers)
router.get('/:id', verifyToken, getUserById)
router.post('/', verifyToken, verifyAdminRole, addUser)
router.put('/:id', verifyToken, verifyAdminRole, editUser)
router.delete('/:id', verifyToken, verifyAdminRole, deleteUser)


export default router