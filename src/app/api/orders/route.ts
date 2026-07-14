import { NextResponse } from 'next/server'
import { createOrder, getOrders } from '@/lib/db'

export async function GET() {
  const orders = await getOrders()
  return NextResponse.json(orders)
}

export async function POST(request: Request) {
  const body = await request.json()
  const { data, error } = await createOrder(body)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
