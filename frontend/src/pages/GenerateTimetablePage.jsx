import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import api from '../utils/api'
import { generateOptimalSchedule, checkConflicts } from '../utils/schedulingEngine'

const GenerateTimetablePage = () => {
  const [formData, setFormData] = useState({
    workingDays: 5,
    startTime: '09:00',
    endTime: '17:00',
    breakDuration: 60,
  })
  const [subjects, setSubjects] = useState([])
  const [newSubject, setNewSubject] = useState({ name: '', weeklyHours: 1, color: '#2563EB', teacher: '' })
  const [schedule, setSchedule] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleAddSubject = () => {
    if (!newSubject.name || newSubject.weeklyHours < 1) {
      toast.error('Please enter valid subject details')
      return
    }
    setSubjects([...subjects, { ...newSubject, id: Date.now() }])
    setNewSubject({ name: '', weeklyHours: 1, color: '#2563EB', teacher: '' })
    toast.success('Subject added!')
  }

  const handleRemoveSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id))
  }

  const handleGenerateSchedule = async () => {
    if (subjects.length === 0) {
      toast.error('Please add at least one subject')
      return
    }

    setLoading(true)
    try {
      const generatedSchedule = generateOptimalSchedule(
        subjects,
        formData.workingDays,
        formData.startTime,
        formData.endTime,
        formData.breakDuration
      )
      
      const conflicts = checkConflicts(generatedSchedule, [])
      if (conflicts.length > 0) {
        toast.error(`Found ${conflicts.length} conflict(s) in schedule`)
      }

      setSchedule(generatedSchedule)
      toast.success('Schedule generated successfully!')
    } catch (error) {
      toast.error('Error generating schedule')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Generate Timetable</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass p-6 rounded-xl"
            >
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Schedule Settings</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Working Days</label>
                  <select
                    value={formData.workingDays}
                    onChange={(e) => setFormData({ ...formData, workingDays: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
                  >
                    {[5, 6, 7].map(days => <option key={days} value={days}>{days} days</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Start Time</label>
                  <input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">End Time</label>
                  <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Break Duration (min)</label>
                  <input
                    type="number"
                    value={formData.breakDuration}
                    onChange={(e) => setFormData({ ...formData, breakDuration: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
                    min="30"
                    max="120"
                  />
                </div>
              </div>
            </motion.div>

            {/* Add Subject */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass p-6 rounded-xl mt-6"
            >
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Add Subject</h2>
              
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Subject name"
                  value={newSubject.name}
                  onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-500"
                />
                <input
                  type="number"
                  placeholder="Weekly hours"
                  value={newSubject.weeklyHours}
                  onChange={(e) => setNewSubject({ ...newSubject, weeklyHours: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-500"
                  min="1"
                  max="10"
                />
                <input
                  type="text"
                  placeholder="Teacher name"
                  value={newSubject.teacher}
                  onChange={(e) => setNewSubject({ ...newSubject, teacher: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-500"
                />
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Color:</span>
                  <input
                    type="color"
                    value={newSubject.color}
                    onChange={(e) => setNewSubject({ ...newSubject, color: e.target.value })}
                    className="w-12 h-10 rounded cursor-pointer"
                  />
                </div>
                <button
                  onClick={handleAddSubject}
                  className="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                  Add Subject
                </button>
              </div>
            </motion.div>
          </div>

          {/* Subjects List & Schedule */}
          <div className="lg:col-span-2">
            {/* Subjects List */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass p-6 rounded-xl mb-6"
            >
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Subjects ({subjects.length})</h2>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {subjects.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400">No subjects added yet</p>
                ) : (
                  subjects.map(subject => (
                    <div key={subject.id} className="flex items-center justify-between bg-gray-100 dark:bg-slate-700 p-3 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: subject.color }}
                        />
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">{subject.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{subject.weeklyHours}h/week • {subject.teacher}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveSubject(subject.id)}
                        className="text-red-500 hover:text-red-700 font-semibold"
                      >
                        ×
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>

            {/* Generate Button */}
            <button
              onClick={handleGenerateSchedule}
              disabled={loading || subjects.length === 0}
              className="w-full bg-gradient-primary text-white py-3 rounded-lg hover:shadow-lg transition font-semibold disabled:opacity-50 mb-6"
            >
              {loading ? 'Generating...' : 'Generate Smart Timetable'}
            </button>

            {/* Schedule Preview */}
            {schedule && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-6 rounded-xl"
              >
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Generated Schedule</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-300 dark:border-slate-600">
                        <th className="px-4 py-2 text-left text-gray-700 dark:text-gray-300">Time</th>
                        {Object.keys(schedule).map(day => (
                          <th key={day} className="px-4 py-2 text-center text-gray-700 dark:text-gray-300">{day}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {schedule[Object.keys(schedule)[0]]?.map((_, timeIndex) => (
                        <tr key={timeIndex} className="border-b border-gray-300 dark:border-slate-600">
                          <td className="px-4 py-2 text-gray-700 dark:text-gray-300 font-semibold">
                            {schedule[Object.keys(schedule)[0]][timeIndex]?.time}
                          </td>
                          {Object.entries(schedule).map(([day, classes]) => (
                            <td key={day} className="px-4 py-2 text-center">
                              {classes[timeIndex] && (
                                <div
                                  className="px-2 py-1 rounded text-white text-xs font-semibold"
                                  style={{ backgroundColor: classes[timeIndex].color }}
                                >
                                  {classes[timeIndex].subject}
                                </div>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default GenerateTimetablePage
