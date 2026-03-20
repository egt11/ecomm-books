import express from 'express'
import { verifyToken } from '../middleware/tokenMiddleware.js'
import { verifyAdminRole } from '../middleware/adminMiddleware.js'
import upload from '../middleware/uploadMiddleware.js'
import { getProducts, getFeatured, getProductById, deleteProduct, addProduct, editProduct} from '../controllers/productController.js'

const router = express.Router()

router.get('/', getProducts)
router.get('/featured', getFeatured)
router.get('/:id', getProductById)
router.post('/', verifyToken, verifyAdminRole, upload.single('image'), addProduct)
router.put('/:id', verifyToken, verifyAdminRole, upload.single('image'), editProduct)
router.delete('/:id', verifyToken, verifyAdminRole, deleteProduct)

export default router