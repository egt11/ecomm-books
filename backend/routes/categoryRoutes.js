import express from 'express'
import { addCategory, deleteCategory, editCategory, getCategories, getOneCategory } from '../controllers/categoryController.js'
import { verifyToken } from '../middleware/tokenMiddleware.js'
import { verifyAdminRole } from '../middleware/adminMiddleware.js'

const router = express.Router()

router.get('/', getCategories)
router.get('/:id', verifyToken, verifyAdminRole, getOneCategory)
router.post('/', verifyToken, verifyAdminRole, addCategory)
router.delete('/:id', verifyToken, verifyAdminRole, deleteCategory)
router.put('/:id', verifyToken, verifyAdminRole, editCategory)


export default router