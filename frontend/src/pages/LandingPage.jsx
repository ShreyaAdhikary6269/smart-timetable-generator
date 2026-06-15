import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Users, FileText, Bell, Sun, Moon } from 'lucide-react'

const LandingPage = ({ toggleDarkMode, isDark }) => {
  const features = [
    { icon: Calendar, title: 'Automatic Scheduling', description: 'AI-powered timetable generation in seconds' },
    { icon: Users, title: 'Teacher Management', description: 'Manage teachers and their availability' },
    { icon: FileText, title: 'Export Options', description: 'Download as PDF or Excel' },
    { icon: Bell, title: 'Notifications', description: 'Real-time alerts for conflicts' },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-gray-900 dark:text-white">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">SmartTimetable</h1>
        <div className="flex items-center gap-4">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Link to="/login" className="px-4 py-2 rounded-lg border border-primary text-primary hover:bg-primary hover:text-white transition">
            Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Smart Timetable Generator
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Automatically generate optimized study and class schedules in seconds. No more conflicts, no more hassle.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-3 bg-gradient-primary text-white rounded-lg hover:shadow-lg transition flex items-center gap-2"
            >
              Get Started <ArrowRight size={20} />
            </Link>
            <button className="px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition">
              Watch Demo
            </button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-12">Powerful Features</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 rounded-xl hover:shadow-lg transition"
              >
                <Icon className="text-primary mb-4" size={32} />
                <h4 className="text-lg font-semibold mb-2">{feature.title}</h4>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="bg-gradient-primary text-white rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to streamline your scheduling?</h3>
          <p className="mb-8 text-lg opacity-90">Join thousands of students using Smart Timetable Generator</p>
          <Link
            to="/register"
            className="inline-block px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:shadow-lg transition"
          >
            Start Free Today
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-slate-700 py-8 px-6 text-center text-gray-600 dark:text-gray-400">
        <p>&copy; 2024 Smart Timetable Generator. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default LandingPage
