import { useLocation, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import * as api from '../api/contractorOffersApi'
import { fetchContractors } from '../api/contractorsApi'
import { loadUser } from '../utils/userStorage'

type UserState = { role?: string; userId?: number; userName?: string }

function errorMessage(error: unknown): string {
  if (error instanceof Error) return error.message
  if (typeof error === 'string') return error
  return 'אירעה שגיאה לא ידועה'
}

export default function ContractorConcreteDetails() {
  const location = useLocation()
  const navigationState = location.state as UserState | null
  const [user, setUser] = useState<UserState | null>(navigationState ?? loadUser())
  const [form, setForm] = useState({
    concrete_id: '',
    quantity: '',
    region: '',
    address: '',
    lat: '',
    lng: '',
    expiry_time: '',
    price: '',
  })
  const [status, setStatus] = useState<string | null>(null)

  useEffect(() => {
    if (user && !user.userId && user.userName) {
      fetchContractors()
        .then((items) => {
          const match = items.find(
            (item) => item.user_name?.trim().toLowerCase() === user.userName?.trim().toLowerCase(),
          )
          if (match?.id) {
            setUser((prev) => ({ ...prev, userId: match.id }))
          }
        })
        .catch((error) => {
          setStatus(errorMessage(error))
        })
    }
  }, [user])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!user?.userId) {
      setStatus('אין מידע משתמש, אנא התחבר או הירשם שוב.')
      return
    }
    setStatus('שולח...')
    try {
      await api.createOffer({
        contractor_id: user.userId,
        concrete_id: form.concrete_id ? Number(form.concrete_id) : undefined,
        quantity: form.quantity,
        address: form.address,
        lat: form.lat ? Number(form.lat) : undefined,
        lng: form.lng ? Number(form.lng) : undefined,
        expiry_time: form.expiry_time,
        region: form.region,
        price: form.price,
      })
      setStatus('פרטי הבטון נשלחו בהצלחה')
      setForm({
        concrete_id: '',
        quantity: '',
        region: '',
        address: '',
        lat: '',
        lng: '',
        expiry_time: '',
        price: '',
      })
    } catch (error) {
      setStatus(errorMessage(error))
    }
  }

  return (
    <main className="page form-page">
      <section className="card">
        <span className="eyebrow">הכנסת פרטי בטון</span>
        <h1>המשך {user?.role === 'contractor' ? 'כקבלן' : 'כמשתמש'}</h1>
        {!user ? (
          <div>
            <p>לא נמצא מידע משתמש. יש להתחבר או להירשם מחדש.</p>
            <Link to="/signin">כניסה</Link>
            <Link to="/signup">הרשמה</Link>
          </div>
        ) : (
          <form onSubmit={submit} className="auth-form">
            <label>
              מזהה סוג בטון
              <input
                type="number"
                value={form.concrete_id}
                onChange={(e) => setForm({ ...form, concrete_id: e.target.value })}
                required
              />
            </label>
            <label>
              כמות (מ"ק)
              <input
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                required
              />
            </label>
            <label>
              אזור
              <input value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} required />
            </label>
            <label>
              כתובת
              <input
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
              />
            </label>
            <label>
              קו רוחב
              <input
                type="number"
                step="any"
                value={form.lat}
                onChange={(e) => setForm({ ...form, lat: e.target.value })}
              />
            </label>
            <label>
              קו אורך
              <input
                type="number"
                step="any"
                value={form.lng}
                onChange={(e) => setForm({ ...form, lng: e.target.value })}
              />
            </label>
            <label>
              תוקף הצעה
              <input
                type="datetime-local"
                value={form.expiry_time}
                onChange={(e) => setForm({ ...form, expiry_time: e.target.value })}
              />
            </label>
            <button className="button button-primary" type="submit">
              שלח פרטי בטון
            </button>
            {status ? <p className="status">{status}</p> : null}
          </form>
        )}
      </section>
    </main>
  )
}
