import User from '../models/User.js'
import Timetable from '../models/Timetable.js'
import Subject from '../models/Subject.js'

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 })
    const count = users.length

    res.json({
      message: 'Users retrieved successfully',
      count,
      users,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving users', error: error.message })
  }
}

export const getAllTimetables = async (req, res) => {
  try {
    const timetables = await Timetable.find()
      .populate('userId', 'name email department')
      .sort({ createdAt: -1 })

    res.json({
      message: 'All timetables retrieved successfully',
      count: timetables.length,
      timetables,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving timetables', error: error.message })
  }
}

export const getAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments()
    const totalTimetables = await Timetable.countDocuments()
    const totalSubjects = await Subject.countDocuments()
    const activeStudents = await User.countDocuments({ role: 'student' })

    const userGrowth = await User.aggregate([
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ])

    res.json({
      totalUsers,
      totalTimetables,
      totalSubjects,
      activeStudents,
      userGrowth,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching analytics', error: error.message })
  }
}
