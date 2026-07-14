import { NextRequest, NextResponse } from 'next/server'
import { getVideos, createVideo } from '@/lib/db'

export async function GET() {
  const videos = await getVideos()
  return NextResponse.json(videos)
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json()
    const { error } = await createVideo(data)
    if (error) return NextResponse.json({ error: error.message }, { status: 400 })
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
