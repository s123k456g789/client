import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { findUserByName } from '../api/userApi'
import { saveUser } from '../utils/userStorage'

export default function SignIn() {
  const navigate = useNavigate()
  const [role, setRole] = useState<'contractor' | 'customer' | null>(null)
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!userName || !password) {
      setError('יש להכניס שם משתמש וסיסמה')
      return
    }
    setError(null)
    setLoading(true)
    try {
      const lookup = await findUserByName(userName)
      
      // בדיקה שהמשתמש בתפקיד שבחרנו
      if (role === 'contractor' && lookup.role !== 'contractor') {
        setError('משתמש זה אינו קבלן רשום')
        setLoading(false)
        return
      }
      if (role === 'customer' && lookup.role !== 'customer') {
        setError('משתמש זה אינו לקוח רשום')
        setLoading(false)
        return
      }

      if (lookup.role === 'contractor') {
        saveUser({ role: 'contractor', userId: lookup.id ?? 0, userName: lookup.user_name ?? userName })
        navigate('/dashboard', {
          state: { role: 'contractor', userId: lookup.id, userName: lookup.user_name ?? userName },
        })
        return
      }
      if (lookup.role === 'customer') {
        saveUser({ role: 'customer', userId: lookup.id ?? 0, userName: lookup.user_name ?? userName })
        navigate('/dashboard', {
          state: { role: 'customer', userId: lookup.id, userName: lookup.user_name ?? userName },
        })
        return
      }
      setError('שם המשתמש לא נמצא במערכת')
    } catch (err) {
      console.error('Sign in error:', err)
      setError('אירעה שגיאה בחיבור לשרת. בדוק את הקונסול.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page auth-page">
      <section className="card">
        <span className="eyebrow">כניסה</span>
        <h1>ברוך הבא</h1>
        
        {!role ? (
          // שלב 1: בחירת תפקיד
          <div className="auth-form">
            <p style={{ marginBottom: '16px', color: 'var(--text-h)' }}>בחר את תפקידך</p>
            <div className="role-choice">
              <button
                type="button"
                className="role-button"
                onClick={() => setRole('contractor')}
              >
                קבלן
              </button>
              <button
                type="button"
                className="role-button"
                onClick={() => setRole('customer')}
              >
                לקוח
              </button>
            </div>
          </div>
        ) : (
          // שלב 2: הכנסה של שם וסיסמה
          <form onSubmit={submit} className="auth-form">
            <div style={{ marginBottom: '16px' }}>
              <button
                type="button"
                className="back-button"
                onClick={() => {
                  setRole(null)
                  setUserName('')
                  setPassword('')
                  setError(null)
                }}
              >
                ← חזור לבחירת תפקיד
              </button>
            </div>
            <label>
              שם משתמש
              <input 
                value={userName} 
                onChange={(e) => setUserName(e.target.value)} 
                type="text" 
                placeholder="שם משתמש" 
                required 
              />
            </label>
            <label>
              סיסמה
              <input 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                type="password" 
                placeholder="סיסמה" 
                required 
              />
            </label>
            <button className="button button-primary" type="submit" disabled={loading}>
              {loading ? 'טוען...' : 'המשך'}
            </button>
            {error ? <p className="status">{error}</p> : null}
          </form>
        )}
      </section>
    </main>
  )
}
