import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useEffect, useState } from 'react'

// Pages
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import GenerateTimetablePage from './pages/GenerateTimetablePage'
import MyTimetablePage from './pages/MyTimetablePage'
import SubjectsPage from './pages/SubjectsPage'
import SettingsPage from './pages/SettingsPage'
import AdminPage from './pages/AdminPage'

// Layouts
import ProtectedRoute from './components/ProtectedRoute'

// Utils
import { initializeDarkMode } from './utils/themeUtils'

function App() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    initializeDarkMode()
    const isDarkMode = localStorage.getItem('darkMode') === 'true'
    setIsDark(isDarkMode)
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !isDark
    setIsDark(newDarkMode)
    localStorage.setItem('darkMode', newDarkMode)
    if (newDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <Router>
      <div className={isDark ? 'dark' : ''}>
        <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage toggleDarkMode={toggleDarkMode} isDark={isDark} />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage toggleDarkMode={toggleDarkMode} isDark={isDark} /></ProtectedRoute>} />
            <Route path="/generate-timetable" element={<ProtectedRoute><GenerateTimetablePage toggleDarkMode={toggleDarkMode} isDark={isDark} /></ProtectedRoute>} />
            <Route path="/my-timetable" element={<ProtectedRoute><MyTimetablePage toggleDarkMode={toggleDarkMode} isDark={isDark} /></ProtectedRoute>} />
            <Route path="/subjects" element={<ProtectedRoute><SubjectsPage toggleDarkMode={toggleDarkMode} isDark={isDark} /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><SettingsPage toggleDarkMode={toggleDarkMode} isDark={isDark} /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><AdminPage toggleDarkMode={toggleDarkMode} isDark={isDark} /></ProtectedRoute>} />
          </Routes>
        </div>
      </div>
      <Toaster position="top-right" />
    </Router>
  )
}

export default App
