import { useEffect, useState } from 'react'
import * as api from '../api/contractorOffersApi'

export default function ContractorOffers() {
  const [list, setList] = useState<api.ContractorOffer[]>([])
  const [form, setForm] = useState<api.ContractorOffer>({ contractor_id: undefined, concrete_id: undefined, quantity: '', address: '', lat: 0, lng: 0, expiry_time: '', region: '', price: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    try {
      const data = await api.fetchOffers()
      setList(data)
    } finally { setLoading(false) }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    try {
      const created = await api.createOffer(form)
      setList((s) => [...s, created])
      setForm({ contractor_id: undefined, concrete_id: undefined, quantity: '', address: '', lat: 0, lng: 0, expiry_time: '', region: '', price: '' })
    } catch (err) { alert(String(err)) }
  }

  async function remove(id?: number) {
    if (!id) return
    if (!confirm('Delete offer?')) return
    try {
      await api.deleteOffer(id)
      setList((s) => s.filter((i) => i.request_id !== id))
    } catch (err) { alert(String(err)) }
  }

  return (
    <main className="page">
      <h1>הצעות קבלנים</h1>
      {loading ? <div>Loading...</div> : (
        <ul>
          {list.map((o) => (
            <li key={o.request_id}>
              #{o.request_id} — סוג בטון: {o.concrete_id ?? 'לא ידוע'} — {o.quantity} מ"ק — {o.region} — {o.address}
              <button onClick={() => remove(o.request_id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}

      <h2>צור הצעה חדשה</h2>
      <form onSubmit={submit}>
        <input
          type="number"
          placeholder="קבלן id"
          value={form.contractor_id ?? ''}
          onChange={(e) => setForm({ ...form, contractor_id: e.target.value ? Number(e.target.value) : undefined })}
        />
        <input
          type="number"
          placeholder="סוג בטון id"
          value={form.concrete_id ?? ''}
          onChange={(e) => setForm({ ...form, concrete_id: e.target.value ? Number(e.target.value) : undefined })}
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
        <input
          type="datetime-local"
          placeholder="תוקף הצעה"
          value={form.expiry_time}
          onChange={(e) => setForm({ ...form, expiry_time: e.target.value })}
        />
        <input placeholder="אזור" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} />
        <input placeholder="מחיר" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <button type="submit">Create</button>
      </form>
    </main>
  )
}
