import User from '../models/User.js'
import Timetable from '../models/Timetable.js'
import Subject from '../models/Subject.js'
import Teacher from '../models/Teacher.js'

export const getDashboardStats = async (req, res) => {
  try {
    const userId = req.userId

    const totalSubjects = await Subject.countDocuments({ userId })
    const totalTimetables = await Timetable.countDocuments({ userId })
    const totalTeachers = await Teacher.countDocuments({ userId })

    // Calculate weekly classes and free periods
    const subjects = await Subject.find({ userId })
    const weeklyClasses = subjects.reduce((sum, subject) => sum + subject.weeklyHours, 0)
    const freePeriods = 40 - weeklyClasses // Assuming 40 hours per week
    const avgHoursPerDay = weeklyClasses / 5

    res.json({
      totalSubjects,
      totalTimetables,
      totalTeachers,
      weeklyClasses,
      freePeriods: Math.max(0, freePeriods),
      avgHoursPerDay: avgHoursPerDay.toFixed(1),
    })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message })
  }
}

export const getUserProfile = async (req, res) => {
  try {
    const userId = req.userId
    const user = await User.findById(userId).select('-password')

    res.json({
      message: 'Profile retrieved successfully',
      user,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving profile', error: error.message })
  }
}

export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.userId
    const { name, department, semester } = req.body

    const user = await User.findByIdAndUpdate(
      userId,
      { name, department, semester },
      { new: true }
    ).select('-password')

    res.json({
      message: 'Profile updated successfully',
      user,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error updating profile', error: error.message })
  }
}
