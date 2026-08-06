import { useState, useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import LoginCard from './components/LoginCard'
import HomePage from './components/HomePage'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="auth-loading-screen">
        <div className="spinner-loader lg-spinner"></div>
        <p className="loading-text">Initializing Career Pilot Portal...</p>
      </div>
    )
  }

  return (
    <div className="app-container">
      {user ? <HomePage user={user} /> : <LoginCard />}
    </div>
  )
}

export default App
