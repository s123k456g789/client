import { API_BASE_URL } from '../config'

export type ContractorOffer = {
  request_id?: number
  concrete_id?: number
  contractor_id?: number
  quantity?: string
  address?: string
  lat?: number
  lng?: number
  expiry_time?: string
  region?: string
  price?: string
}

const BASE = API_BASE_URL

export async function fetchOffers(): Promise<ContractorOffer[]> {
  const res = await fetch(`${BASE}/contractor-offers/`)
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function createOffer(data: ContractorOffer): Promise<ContractorOffer> {
  const res = await fetch(`${BASE}/contractor-offers/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function updateOffer(id: number, data: ContractorOffer): Promise<ContractorOffer> {
  const res = await fetch(`${BASE}/contractor-offers/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function deleteOffer(id: number): Promise<void> {
  const res = await fetch(`${BASE}/contractor-offers/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error(await res.text())
}

export default { fetchOffers, createOffer, updateOffer, deleteOffer }
