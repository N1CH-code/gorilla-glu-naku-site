import { NextRequest, NextResponse } from 'next/server'
import { getSupabase } from '@/lib/supabase'

export async function GET() {
  const supabase = getSupabase()
  const { data } = await supabase.from('contacts').select('*').order('created_at', { ascending: false })
  return NextResponse.json(data || [])
}

export async function POST(req: NextRequest) {
  try {
    const { name, email, company, request_type, message } = await req.json()
    const supabase = getSupabase()
    const record: Record<string, any> = { name, email, message, request_type: request_type || 'other' }
    if (company) record.company = company
    const { error } = await supabase.from('contacts').insert([record])
    if (error) return NextResponse.json({ error: error.message }, { status: 400 })
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
