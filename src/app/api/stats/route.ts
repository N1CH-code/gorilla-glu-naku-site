import { NextResponse } from 'next/server'
import { getAdminSupabase } from '@/lib/supabase'

export async function GET() {
  const fallback = { total: 0, today: 0, unique_visitors: 0, today_unique: 0 }

  try {
    const supabase = getAdminSupabase()

    const today = new Date().toISOString().split('T')[0]

    const [totalRes, todayRes] = await Promise.all([
      supabase.from('page_views').select('*', { count: 'exact', head: true }),
      supabase.from('page_views').select('*', { count: 'exact', head: true }).eq('date', today),
    ])

    const [visitorsRes, todayVisitorsRes] = await Promise.all([
      supabase.from('page_views').select('visitor_id').not('visitor_id', 'is', null),
      supabase.from('page_views').select('visitor_id').eq('date', today).not('visitor_id', 'is', null),
    ])

    const uniqueVisitors = new Set(visitorsRes.data?.map(v => v.visitor_id) || []).size
    const todayUnique = new Set(todayVisitorsRes.data?.map(v => v.visitor_id) || []).size

    return NextResponse.json({
      total: totalRes.count || 0,
      today: todayRes.count || 0,
      unique_visitors: uniqueVisitors,
      today_unique: todayUnique,
    })
  } catch {
    return NextResponse.json(fallback)
  }
}
