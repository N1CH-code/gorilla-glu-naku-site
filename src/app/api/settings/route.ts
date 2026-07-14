import { NextRequest, NextResponse } from 'next/server'
import { getAdminSupabase } from '@/lib/supabase'

export async function GET() {
  try {
    const supabase = getAdminSupabase()
    const { data } = await supabase.from('site_settings').select('key, value')
    const settings: Record<string, any> = {}
    data?.forEach((s) => { settings[s.key] = s.value })
    return NextResponse.json(settings)
  } catch {
    return NextResponse.json({ maintenance: { enabled: false } })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { key, value } = await req.json()
    const supabase = getAdminSupabase()
    const { error } = await supabase.from('site_settings').upsert({ key, value }, { onConflict: 'key' })
    if (error) return NextResponse.json({ error: error.message }, { status: 400 })
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
