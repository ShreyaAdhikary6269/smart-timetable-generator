export const initializeDarkMode = () => {
  const darkMode = localStorage.getItem('darkMode')
  if (darkMode === 'true') {
    document.documentElement.classList.add('dark')
  } else if (darkMode === null) {
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('darkMode', 'true')
    }
  }
}

export const toggleDarkMode = () => {
  const isDark = document.documentElement.classList.contains('dark')
  if (isDark) {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('darkMode', 'false')
  } else {
    document.documentElement.classList.add('dark')
    localStorage.setItem('darkMode', 'true')
  }
}
