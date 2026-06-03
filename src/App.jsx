import { useState, useEffect } from 'react'
import HomePage from './pages/HomePage'
import SetupPage from './pages/SetupPage'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [username, setUsername] = useState('')

  // Charger l'utilisateur depuis localStorage
  useEffect(() => {
    const saved = localStorage.getItem('cofrap_user')
    if (saved) {
      setUsername(saved)
      setCurrentPage('dashboard')
    }
  }, [])

  const handleSetupComplete = (user) => {
    setUsername(user)
    localStorage.setItem('cofrap_user', user)
    setCurrentPage('login')
  }

  const handleLoginSuccess = (user) => {
    setUsername(user)
    localStorage.setItem('cofrap_user', user)
    setCurrentPage('dashboard')
  }

  const handleLogout = () => {
    setUsername('')
    localStorage.removeItem('cofrap_user')
    setCurrentPage('home')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {currentPage === 'home' && (
        <HomePage
          onSetup={() => setCurrentPage('setup')}
          onLogin={() => setCurrentPage('login')}
        />
      )}

      {currentPage === 'setup' && (
        <SetupPage
          onComplete={handleSetupComplete}
          onCancel={() => setCurrentPage('home')}
        />
      )}

      {currentPage === 'login' && (
        <LoginPage
          onSuccess={handleLoginSuccess}
          onCancel={() => setCurrentPage('home')}
        />
      )}

      {currentPage === 'dashboard' && (
        <DashboardPage
          username={username}
          onLogout={handleLogout}
          onRenew={() => setCurrentPage('setup')}
        />
      )}
    </div>
  )
}
