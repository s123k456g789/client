//לקוחות

export type Customer = {
    id?: number,
    first_name: string,
    last_name: string,
    user_name: string,
    password: string,
    phone: string,
    concrete_type?: string,
    quantity?: string,
    delivery_address?: string,
    desired_date?: string,
    notes?: string
}
