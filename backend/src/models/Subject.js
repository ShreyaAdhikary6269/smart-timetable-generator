import mongoose from 'mongoose'

const subjectSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  code: String,
  weeklyHours: {
    type: Number,
    required: true,
    min: 1,
    max: 10,
  },
  color: {
    type: String,
    default: '#2563EB',
  },
  teacher: String,
  credit: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

export default mongoose.model('Subject', subjectSchema)
