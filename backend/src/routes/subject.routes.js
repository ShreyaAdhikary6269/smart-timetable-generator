import express from 'express'
import { verifyToken } from '../middleware/auth.js'
import {
  createSubject,
  getSubjects,
  updateSubject,
  deleteSubject,
} from '../controllers/subject.controller.js'

const router = express.Router()

router.post('/', verifyToken, createSubject)
router.get('/', verifyToken, getSubjects)
router.put('/:id', verifyToken, updateSubject)
router.delete('/:id', verifyToken, deleteSubject)

export default router
