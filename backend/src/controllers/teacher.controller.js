import Teacher from '../models/Teacher.js'

export const createTeacher = async (req, res) => {
  try {
    const { name, email, phone, subjects, availability } = req.body
    const userId = req.userId

    const teacher = new Teacher({
      userId,
      name,
      email,
      phone,
      subjects,
      availability,
    })

    await teacher.save()

    res.status(201).json({
      message: 'Teacher created successfully',
      teacher,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error creating teacher', error: error.message })
  }
}

export const getTeachers = async (req, res) => {
  try {
    const userId = req.userId
    const teachers = await Teacher.find({ userId }).sort({ createdAt: -1 })

    res.json({
      message: 'Teachers retrieved successfully',
      teachers,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving teachers', error: error.message })
  }
}

export const updateTeacher = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.userId

    const teacher = await Teacher.findById(id)
    if (!teacher || teacher.userId.toString() !== userId) {
      return res.status(404).json({ message: 'Teacher not found' })
    }

    Object.assign(teacher, req.body)
    await teacher.save()

    res.json({
      message: 'Teacher updated successfully',
      teacher,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error updating teacher', error: error.message })
  }
}

export const deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.userId

    const teacher = await Teacher.findById(id)
    if (!teacher || teacher.userId.toString() !== userId) {
      return res.status(404).json({ message: 'Teacher not found' })
    }

    await Teacher.findByIdAndDelete(id)

    res.json({
      message: 'Teacher deleted successfully',
    })
  } catch (error) {
    res.status(500).json({ message: 'Error deleting teacher', error: error.message })
  }
}
