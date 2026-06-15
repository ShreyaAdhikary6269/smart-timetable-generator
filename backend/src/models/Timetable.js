import mongoose from 'mongoose'

const timetableSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: String,
  description: String,
  workingDays: {
    type: Number,
    default: 5,
  },
  startTime: String,
  endTime: String,
  breakDuration: Number,
  timetableData: {
    type: Map,
    of: Array,
  },
  conflicts: [{
    type: String,
  }],
  isActive: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
})

export default mongoose.model('Timetable', timetableSchema)
