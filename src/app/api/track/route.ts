import { NextRequest, NextResponse } from 'next/server'
import { getSupabase } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const { path, visitor_id, referrer } = await req.json()
    const supabase = getSupabase()
    const { error } = await supabase.from('page_views').insert([
      { path, visitor_id: visitor_id || null, referrer: referrer || null, date: new Date().toISOString().split('T')[0] },
    ])
    if (error) return NextResponse.json({ error: error.message }, { status: 400 })
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
