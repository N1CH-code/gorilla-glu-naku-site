import { NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import sharp from 'sharp'

const MB = 1024 * 1024

export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const file = formData.get('file') as File | null
    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })

    if (file.size > 20 * MB) {
      return NextResponse.json({ error: 'File too large. Max 20MB.' }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const ext = file.name.split('.').pop() || 'png'
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
    const dir = join(process.cwd(), 'uploads')
    const filepath = join(dir, filename)

    await mkdir(dir, { recursive: true })

    let output: Buffer
    if (ext.match(/^jpe?g$/i)) {
      output = await sharp(buffer).resize(800, 800, { fit: 'inside' }).jpeg({ quality: 75 }).toBuffer()
    } else if (ext.match(/^png$/i)) {
      output = await sharp(buffer).resize(800, 800, { fit: 'inside' }).png({ quality: 75 }).toBuffer()
    } else if (ext.match(/^webp$/i)) {
      output = await sharp(buffer).resize(800, 800, { fit: 'inside' }).webp({ quality: 75 }).toBuffer()
    } else {
      output = buffer
    }

    await writeFile(filepath, output)

    return NextResponse.json({ url: `/api/uploads/${filename}` })
  } catch (e: any) {
    console.error('Upload API error:', e)
    return NextResponse.json({ error: e.message || 'Upload failed' }, { status: 500 })
  }
}
