import { NextRequest, NextResponse } from 'next/server'
import { getShows, createShow } from '@/lib/db'

export async function GET() {
  const shows = await getShows()
  return NextResponse.json(shows)
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json()
    const { error } = await createShow(data)
    if (error) return NextResponse.json({ error: error.message }, { status: 400 })
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
