import express from 'express'
import { verifyToken } from '../middleware/tokenMiddleware.js'
import { verifyAdminRole } from '../middleware/adminMiddleware.js'
import { adminDeleteAddress, adminGetAllAddresses } from '../controllers/addressController.js'

const router = express.Router()

router.get('/', verifyToken, verifyAdminRole, adminGetAllAddresses)
router.delete('/:id', verifyToken, verifyAdminRole, adminDeleteAddress)

export default router