import { NextResponse } from 'next/server'
import { getOrders } from '@/lib/db'

export async function GET() {
  const orders = await getOrders()

  const headers = [
    'ID', 'Customer Name', 'Email', 'Phone', 'Address', 'City', 'Country',
    'Postal Code', 'Items', 'Total', 'Currency', 'Payment Status', 'Shipping Status', 'Date'
  ]

  const rows = orders.map((order) => [
    order.id,
    order.customer_name,
    order.customer_email,
    order.customer_phone,
    order.address,
    order.city,
    order.country,
    order.postal_code,
    JSON.stringify(order.items),
    order.total,
    order.currency,
    order.payment_status,
    order.shipping_status,
    order.created_at,
  ])

  const csv = [headers.join(','), ...rows.map((row) => row.map((cell) => `"${cell}"`).join(','))].join('\n')

  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': `attachment; filename=orders-${Date.now()}.csv`,
    },
  })
}
