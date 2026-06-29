import { useNavigate, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { loadUser } from '../utils/userStorage'
import '../styles/Dashboard.css'

type UserState = { role?: string; userId?: number; userName?: string }

export default function Dashboard() {
  const navigate = useNavigate()
  const location = useLocation()
  const navigationState = location.state as UserState | null
  const [user, setUser] = useState<UserState | null>(navigationState ?? loadUser())

  useEffect(() => {
    if (!user) {
      navigate('/signin')
    }
  }, [user, navigate])

  if (!user) {
    return null
  }

  const handleHistoryClick = () => {
    if (user.role === 'contractor') {
      navigate('/contractor-offers', { state: user })
    } else if (user.role === 'customer') {
      navigate('/concrete-requests', { state: user })
    }
  }

  const handleNewRequestClick = () => {
    if (user.role === 'contractor') {
      navigate('/contractor-details', { state: user })
    } else if (user.role === 'customer') {
      navigate('/customer-details', { state: user })
    }
  }

  return (
    <main className="page dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>ברוכים הבאים, {user.userName}!</h1>
          <p>בחר פעולה להמשך</p>
        </div>

        <div className="dashboard-cards">
          <div className="dashboard-card" onClick={handleHistoryClick}>
            <div className="card-icon">📋</div>
            <h2>היסטוריית הזמנות</h2>
            <p>
              {user.role === 'contractor'
                ? 'צפה בהצעות שלך'
                : 'צפה בהזמנות שלך'}
            </p>
            <button className="card-button">לחץ כאן</button>
          </div>

          <div className="dashboard-card" onClick={handleNewRequestClick}>
            <div className="card-icon">➕</div>
            <h2>בקשה חדשה</h2>
            <p>
              {user.role === 'contractor'
                ? 'הגש בטון חדש'
                : 'בקש בטון חדש'}
            </p>
            <button className="card-button">לחץ כאן</button>
          </div>
        </div>
      </div>
    </main>
  )
}
