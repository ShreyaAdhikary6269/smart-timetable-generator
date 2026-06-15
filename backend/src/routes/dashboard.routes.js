import express from 'express'
import { verifyToken } from '../middleware/auth.js'
import {
  getDashboardStats,
  getUserProfile,
  updateUserProfile,
} from '../controllers/dashboard.controller.js'

const router = express.Router()

router.get('/stats', verifyToken, getDashboardStats)
router.get('/profile', verifyToken, getUserProfile)
router.put('/profile', verifyToken, updateUserProfile)

export default router
