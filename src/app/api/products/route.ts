import { NextRequest, NextResponse } from 'next/server'
import { getAllProducts, createProduct } from '@/lib/db'

export async function GET() {
  const products = await getAllProducts()
  return NextResponse.json(products)
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json()
    const { error } = await createProduct(data)
    if (error) return NextResponse.json({ error: error.message }, { status: 400 })
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
