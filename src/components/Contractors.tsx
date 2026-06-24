import { useEffect, useState } from 'react'
import * as api from '../api/contractorsApi'
import type { Contractor } from '../model/contractors'

export default function Contractors() {
  const [list, setList] = useState<Contractor[]>([])
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<Contractor>({ first_name: '', last_name: '', user_name: '', password: '', phone: '' })

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    try {
      const data = await api.fetchContractors()
      setList(data)
    } finally { setLoading(false) }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    try {
      const created = await api.createContractor(form)
      setList((s) => [...s, created])
      setForm({ first_name: '', last_name: '', user_name: '', password: '', phone: '' })
    } catch (err) {
      alert(String(err))
    }
  }

  async function remove(id?: number) {
    if (!id) return
    if (!confirm('Delete contractor?')) return
    try {
      await api.deleteContractor(id)
      setList((s) => s.filter((c) => c.id !== id))
    } catch (err) { alert(String(err)) }
  }

  return (
    <div>
      <h2>Contractors</h2>
      {loading ? <div>Loading...</div> : (
        <ul>
          {list.map((c) => (
            <li key={c.id}>
              {c.first_name} {c.last_name} — {c.phone}
              <button onClick={() => remove(c.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}

      <h3>Create</h3>
      <form onSubmit={submit}>
        <input placeholder="First name" value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} />
        <input placeholder="Last name" value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} />
        <input placeholder="Username" value={form.user_name} onChange={(e) => setForm({ ...form, user_name: e.target.value })} />
        <input placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <button type="submit">Create</button>
      </form>
    </div>
  )
}
