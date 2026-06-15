import Timetable from '../models/Timetable.js'
import Subject from '../models/Subject.js'

export const generateTimetable = async (req, res) => {
  try {
    const { title, workingDays, startTime, endTime, breakDuration, timetableData, subjectIds } = req.body
    const userId = req.userId

    const timetable = new Timetable({
      userId,
      title,
      workingDays,
      startTime,
      endTime,
      breakDuration,
      timetableData,
    })

    await timetable.save()

    // Emit socket event
    const io = req.app.get('io')
    io.emit('timetable-generated', {
      userId,
      timetableId: timetable._id,
      message: 'Timetable generated successfully',
    })

    res.status(201).json({
      message: 'Timetable generated successfully',
      timetable,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error generating timetable', error: error.message })
  }
}

export const getTimetables = async (req, res) => {
  try {
    const userId = req.userId
    const timetables = await Timetable.find({ userId }).sort({ createdAt: -1 })

    res.json({
      message: 'Timetables retrieved successfully',
      timetables,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving timetables', error: error.message })
  }
}

export const getTimetable = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.userId

    const timetable = await Timetable.findById(id)
    if (!timetable || timetable.userId.toString() !== userId) {
      return res.status(404).json({ message: 'Timetable not found' })
    }

    res.json({
      message: 'Timetable retrieved successfully',
      timetable,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving timetable', error: error.message })
  }
}

export const updateTimetable = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.userId

    const timetable = await Timetable.findById(id)
    if (!timetable || timetable.userId.toString() !== userId) {
      return res.status(404).json({ message: 'Timetable not found' })
    }

    Object.assign(timetable, req.body)
    timetable.updatedAt = Date.now()
    await timetable.save()

    res.json({
      message: 'Timetable updated successfully',
      timetable,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error updating timetable', error: error.message })
  }
}

export const deleteTimetable = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.userId

    const timetable = await Timetable.findById(id)
    if (!timetable || timetable.userId.toString() !== userId) {
      return res.status(404).json({ message: 'Timetable not found' })
    }

    await Timetable.findByIdAndDelete(id)

    res.json({
      message: 'Timetable deleted successfully',
    })
  } catch (error) {
    res.status(500).json({ message: 'Error deleting timetable', error: error.message })
  }
}
