import express from 'express'
import { verifyToken } from '../middleware/auth.js'
import {
  createTeacher,
  getTeachers,
  updateTeacher,
  deleteTeacher,
} from '../controllers/teacher.controller.js'

const router = express.Router()

router.post('/', verifyToken, createTeacher)
router.get('/', verifyToken, getTeachers)
router.put('/:id', verifyToken, updateTeacher)
router.delete('/:id', verifyToken, deleteTeacher)

export default router
