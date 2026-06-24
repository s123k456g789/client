import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { findUserByName } from '../api/userApi'
import { saveUser } from '../utils/userStorage'

export default function SignIn() {
  const navigate = useNavigate()
  const [userName, setUserName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [greeting, setGreeting] = useState<string | null>(null)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setGreeting(null)
    const lookup = await findUserByName(userName)
    if (lookup.role === 'contractor') {
      setGreeting('שלום קבלן')
      saveUser({ role: 'contractor', userId: lookup.id ?? 0, userName: lookup.user_name ?? userName })
      navigate('/contractor-details', {
        state: { role: 'contractor', userId: lookup.id, userName: lookup.user_name ?? userName },
      })
      return
    }
    if (lookup.role === 'customer') {
      setGreeting('שלום לקוח')
      saveUser({ role: 'customer', userId: lookup.id ?? 0, userName: lookup.user_name ?? userName })
      navigate('/customer-details', {
        state: { role: 'customer', userId: lookup.id, userName: lookup.user_name ?? userName },
      })
      return
    }
    setError('שם המשתמש לא נמצא במערכת כלקוח או קבלן.')
  }

  return (
    <main className="page auth-page">
      <section className="card">
        <span className="eyebrow">כניסה</span>
        <h1>ברוך הבא</h1>
        {greeting ? <p className="status">{greeting}</p> : null}
        <form onSubmit={submit} className="auth-form">
          <label>
            שם משתמש
            <input value={userName} onChange={(e) => setUserName(e.target.value)} type="text" placeholder="שם משתמש" required />
          </label>
          <label>
            סיסמה
            <input type="password" placeholder="סיסמה" required />
          </label>
          <button className="button button-primary" type="submit">
            המשך
          </button>
          {error ? <p className="status">{error}</p> : null}
        </form>
      </section>
    </main>
  )
}
