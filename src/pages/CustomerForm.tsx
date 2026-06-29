import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Customer } from '../model/customers'
import * as api from '../api/customersApi'
import { saveUser } from '../utils/userStorage'

export default function CustomerForm() {
  const [form, setForm] = useState<Customer>({ first_name: '', last_name: '', user_name: '', password: '', phone: '' })
  const [status, setStatus] = useState<string | null>(null)
  const navigate = useNavigate()

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('שולח...')
    try {
      const created = await api.createCustomer(form)
      setStatus('הפרטים נרשמו בהצלחה')
      saveUser({ role: 'customer', userId: created.id ?? 0, userName: created.user_name })
      navigate('/dashboard', { state: { role: 'customer', userId: created.id, userName: created.user_name } })
    } catch (err) {
      setStatus('אירעה שגיאה, נסה שוב')
    }
  }

  return (
    <main className="page form-page">
      <section className="card">
        <span className="eyebrow">טופס לקוח</span>
        <h1>רישום לקוח</h1>
        <form onSubmit={submit} className="auth-form">
          <label>
            שם פרטי
            <input value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} required />
          </label>
          <label>
            שם משפחה
            <input value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} required />
          </label>
          <label>
            שם משתמש
            <input value={form.user_name} onChange={(e) => setForm({ ...form, user_name: e.target.value })} required />
          </label>
          <label>
            סיסמה
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          </label>
          <label>
            טלפון
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          </label>
          <button className="button button-primary" type="submit">המשך לפרטי בטון</button>
          {status ? <p className="status">{status}</p> : null}
        </form>
      </section>
    </main>
  )
}
