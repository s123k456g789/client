import type { Contractor } from '../model/contractors'

import { API_BASE_URL } from '../config'
const BASE = API_BASE_URL

export async function fetchContractors(): Promise<Contractor[]> {
  const res = await fetch(`${BASE}/contractors/`)
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function createContractor(data: Contractor): Promise<Contractor> {
  const res = await fetch(`${BASE}/contractors/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function updateContractor(id: number, data: Contractor): Promise<Contractor> {
  const res = await fetch(`${BASE}/contractors/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function deleteContractor(id: number): Promise<void> {
  const res = await fetch(`${BASE}/contractors/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error(await res.text())
}

export default { fetchContractors, createContractor, updateContractor, deleteContractor }
