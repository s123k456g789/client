import { API_BASE_URL } from '../config'

export type ConcreteRequest = {
  request_id?: number
  customer_id?: number
  purpose_id?: number
  quantity?: string
  address?: string
  lat: number
  lng: number
  date?: string
  region?: string
}

const BASE = API_BASE_URL

export async function fetchRequests(): Promise<ConcreteRequest[]> {
  const res = await fetch(`${BASE}/concrete-requests/`)
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function createRequest(data: ConcreteRequest): Promise<ConcreteRequest> {
  const res = await fetch(`${BASE}/concrete-requests/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function updateRequest(id: number, data: ConcreteRequest): Promise<ConcreteRequest> {
  const res = await fetch(`${BASE}/concrete-requests/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function deleteRequest(id: number): Promise<void> {
  const res = await fetch(`${BASE}/concrete-requests/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error(await res.text())
}

export default { fetchRequests, createRequest, updateRequest, deleteRequest }
