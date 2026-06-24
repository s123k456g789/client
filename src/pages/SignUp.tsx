import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function SignUp() {
  const [role, setRole] = useState<'contractor' | 'customer'>('contractor')
  const navigate = useNavigate()

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (role === 'contractor') {
      navigate('/signup/contractor')
      return
    }
    if (role === 'customer') {
      navigate('/signup/customer')
      return
    }
  }

  return (
    <main className="page auth-page">
      <section className="card">
        <span className="eyebrow">הרשמה</span>
        <h1>בחר תפקיד</h1>
        <form onSubmit={submit} className="auth-form">
          <label>
            אני רוצה להירשם בתור
            <select value={role} onChange={(e) => setRole(e.target.value as 'contractor' | 'customer')}>
              <option value="contractor">קבלן</option>
              <option value="customer">לקוח</option>
            </select>
          </label>
          <button className="button button-primary" type="submit">
            המשך
          </button>
          <p className="meta">
            כבר רשום? <Link to="/signin">התחבר כאן</Link>
          </p>
        </form>
      </section>
    </main>
  )
}
