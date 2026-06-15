import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, BookOpen, Clock, Calendar, LogOut, Sun, Moon } from 'lucide-react'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../utils/api'

const DashboardPage = ({ toggleDarkMode, isDark }) => {
  const [user, setUser] = useState(null)
  const [stats, setStats] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}')
    setUser(userData)
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await api.get('/dashboard/stats')
      setStats(response.data)
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    toast.success('Logged out successfully')
    navigate('/login')
  }

  const statCards = [
    { icon: BookOpen, label: 'Total Subjects', value: stats?.totalSubjects || 0, color: 'bg-blue-500' },
    { icon: Calendar, label: 'Weekly Classes', value: stats?.weeklyClasses || 0, color: 'bg-purple-500' },
    { icon: Clock, label: 'Free Periods', value: stats?.freePeriods || 0, color: 'bg-pink-500' },
    { icon: BarChart3, label: 'Avg Hours/Day', value: stats?.avgHoursPerDay || 0, color: 'bg-cyan-500' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-screen bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 p-6">
        <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-12">SmartTimetable</h1>
        <nav className="space-y-4">
          {[{ name: 'Dashboard', path: '/dashboard' }, { name: 'Generate Timetable', path: '/generate-timetable' }, { name: 'My Timetable', path: '/my-timetable' }, { name: 'Subjects', path: '/subjects' }, { name: 'Settings', path: '/settings' }].map(item => (
            <Link
              key={item.path}
              to={item.path}
              className="block px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition"
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-6 left-6 right-6 space-y-2">
          <button
            onClick={toggleDarkMode}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 transition"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
            {isDark ? 'Light' : 'Dark'} Mode
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome, {user?.name}</h2>
          <p className="text-gray-600 dark:text-gray-400">Here's your timetable dashboard</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, index) => {
            const Icon = card.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 rounded-xl"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{card.label}</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{card.value}</p>
                  </div>
                  <div className={`${card.color} p-3 rounded-lg text-white`}>
                    <Icon size={24} />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Link
            to="/generate-timetable"
            className="glass p-8 rounded-xl hover:shadow-lg transition text-center"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Generate New Timetable</h3>
            <p className="text-gray-600 dark:text-gray-400">Create an optimized schedule for your subjects</p>
          </Link>
          <Link
            to="/subjects"
            className="glass p-8 rounded-xl hover:shadow-lg transition text-center"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Manage Subjects</h3>
            <p className="text-gray-600 dark:text-gray-400">Add, edit, or remove subjects from your list</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
