import Subject from '../models/Subject.js'

export const createSubject = async (req, res) => {
  try {
    const { name, code, weeklyHours, color, teacher, credit } = req.body
    const userId = req.userId

    const subject = new Subject({
      userId,
      name,
      code,
      weeklyHours,
      color,
      teacher,
      credit,
    })

    await subject.save()

    res.status(201).json({
      message: 'Subject created successfully',
      subject,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error creating subject', error: error.message })
  }
}

export const getSubjects = async (req, res) => {
  try {
    const userId = req.userId
    const subjects = await Subject.find({ userId }).sort({ createdAt: -1 })

    res.json({
      message: 'Subjects retrieved successfully',
      subjects,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving subjects', error: error.message })
  }
}

export const updateSubject = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.userId

    const subject = await Subject.findById(id)
    if (!subject || subject.userId.toString() !== userId) {
      return res.status(404).json({ message: 'Subject not found' })
    }

    Object.assign(subject, req.body)
    await subject.save()

    res.json({
      message: 'Subject updated successfully',
      subject,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error updating subject', error: error.message })
  }
}

export const deleteSubject = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.userId

    const subject = await Subject.findById(id)
    if (!subject || subject.userId.toString() !== userId) {
      return res.status(404).json({ message: 'Subject not found' })
    }

    await Subject.findByIdAndDelete(id)

    res.json({
      message: 'Subject deleted successfully',
    })
  } catch (error) {
    res.status(500).json({ message: 'Error deleting subject', error: error.message })
  }
}
