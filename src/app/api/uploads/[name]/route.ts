import { NextResponse } from 'next/server'
import { readFile } from 'fs/promises'
import { join } from 'path'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params

  const decoded = decodeURIComponent(name)
  const safe = decoded.replace(/\.\.\//g, '').replace(/\.\.\\\\/g, '')

  const filepath = join(process.cwd(), 'uploads', safe)

  try {
    const buffer = await readFile(filepath)
    const ext = safe.split('.').pop()?.toLowerCase() || 'png'
    const mimes: Record<string, string> = {
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      png: 'image/png',
      webp: 'image/webp',
      gif: 'image/gif',
    }
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': mimes[ext] || 'application/octet-stream',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
}
