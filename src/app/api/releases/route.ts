import { NextRequest, NextResponse } from 'next/server'
import { getReleases, createRelease } from '@/lib/db'

export async function GET() {
  const releases = await getReleases()
  return NextResponse.json(releases)
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json()
    const { error } = await createRelease(data)
    if (error) return NextResponse.json({ error: error.message }, { status: 400 })
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
