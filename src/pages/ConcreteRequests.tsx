import { useEffect, useState } from 'react'
import * as api from '../api/concreteRequestsApi'

export default function ConcreteRequests() {
  const [list, setList] = useState<api.ConcreteRequest[]>([])
  const [form, setForm] = useState<api.ConcreteRequest>({ customer_id: undefined, purpose_id: undefined, quantity: '', address: '', lat: 0, lng: 0, region: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    try {
      const data = await api.fetchRequests()
      setList(data)
    } finally { setLoading(false) }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    try {
      const created = await api.createRequest(form)
      setList((s) => [...s, created])
      setForm({ customer_id: undefined, purpose_id: undefined, quantity: '', address: '', lat: 0, lng: 0, region: '' })
    } catch (err) { alert(String(err)) }
  }

  async function remove(id?: number) {
    if (!id) return
    if (!confirm('Delete request?')) return
    try {
      await api.deleteRequest(id)
      setList((s) => s.filter((i) => i.request_id !== id))
    } catch (err) { alert(String(err)) }
  }

  return (
    <main className="page">
      <h1>בקשות בטון של לקוחות</h1>
      {loading ? <div>Loading...</div> : (
        <ul>
          {list.map((o) => (
            <li key={o.request_id}>
              #{o.request_id} — קוד מטרה: {o.purpose_id ?? 'לא ידוע'} — {o.quantity} מ"ק — {o.region} — {o.address}
              <button onClick={() => remove(o.request_id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}

      <h2>צור בקשה חדשה</h2>
      <form onSubmit={submit}>
        <input
          type="number"
          placeholder="לקוח id"
          value={form.customer_id ?? ''}
          onChange={(e) => setForm({ ...form, customer_id: e.target.value ? Number(e.target.value) : undefined })}
        />
        <input
          type="number"
          placeholder="מטרה id"
          value={form.purpose_id ?? ''}
          onChange={(e) => setForm({ ...form, purpose_id: e.target.value ? Number(e.target.value) : undefined })}
        />
        <input placeholder="כמות" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
        <input placeholder="כתובת" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <input
          type="number"
          step="any"
          placeholder="קו רוחב"
          value={form.lat}
          onChange={(e) => setForm({ ...form, lat: Number(e.target.value) })}
        />
        <input
          type="number"
          step="any"
          placeholder="קו אורך"
          value={form.lng}
          onChange={(e) => setForm({ ...form, lng: Number(e.target.value) })}
        />
        <input placeholder="אזור" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} />
        <button type="submit">Create</button>
      </form>
    </main>
  )
}
