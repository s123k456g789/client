import { fetchContractors } from './contractorsApi'
import { fetchCustomers } from './customersApi'

export type UserRole = 'contractor' | 'customer' | 'unknown'

export type UserLookupResult = {
  role: UserRole
  id?: number
  user_name?: string
}

export async function findUserRole(user_name: string): Promise<UserRole> {
  const result = await findUserByName(user_name)
  return result.role
}

export async function findUserByName(user_name: string): Promise<UserLookupResult> {
  const [contractors, customers] = await Promise.all([
    fetchContractors(),
    fetchCustomers(),
  ])

  const normalized = user_name.trim().toLowerCase()
  const contractor = contractors.find((item) => item.user_name.trim().toLowerCase() === normalized)
  if (contractor) {
    return { role: 'contractor', id: contractor.id, user_name: contractor.user_name }
  }

  const customer = customers.find((item) => item.user_name.trim().toLowerCase() === normalized)
  if (customer) {
    return { role: 'customer', id: customer.id, user_name: customer.user_name }
  }

  return { role: 'unknown' }
}
