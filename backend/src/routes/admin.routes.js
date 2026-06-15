import express from 'express'
import { verifyAdmin } from '../middleware/auth.js'
import {
  getAllUsers,
  getAllTimetables,
  getAnalytics,
} from '../controllers/admin.controller.js'

const router = express.Router()

router.get('/users', verifyAdmin, getAllUsers)
router.get('/timetables', verifyAdmin, getAllTimetables)
router.get('/analytics', verifyAdmin, getAnalytics)

export default router
