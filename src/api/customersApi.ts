import type { Customer } from '../model/customers'

import { API_BASE_URL } from '../config'
const BASE = API_BASE_URL

export async function fetchCustomers(): Promise<Customer[]> {
  const res = await fetch(`${BASE}/customers/`)
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function createCustomer(data: Customer): Promise<Customer> {
  const res = await fetch(`${BASE}/customers/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function updateCustomer(id: number, data: Customer): Promise<Customer> {
  const res = await fetch(`${BASE}/customers/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function deleteCustomer(id: number): Promise<void> {
  const res = await fetch(`${BASE}/customers/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error(await res.text())
}

export default { fetchCustomers, createCustomer, updateCustomer, deleteCustomer }
