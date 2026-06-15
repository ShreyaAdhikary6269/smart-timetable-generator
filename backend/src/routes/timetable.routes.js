import express from 'express'
import { verifyToken } from '../middleware/auth.js'
import {
  generateTimetable,
  getTimetables,
  getTimetable,
  updateTimetable,
  deleteTimetable,
} from '../controllers/timetable.controller.js'

const router = express.Router()

router.post('/generate', verifyToken, generateTimetable)
router.get('/', verifyToken, getTimetables)
router.get('/:id', verifyToken, getTimetable)
router.put('/:id', verifyToken, updateTimetable)
router.delete('/:id', verifyToken, deleteTimetable)

export default router
