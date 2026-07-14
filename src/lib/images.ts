const SUPABASE_STORAGE_RE = /^(https?:\/\/[^/]+\/storage\/v1\/object\/public\/)/
const SUPABASE_PROJECT_RE = /^https?:\/\/([^.]+)\.supabase\.co/

export function optimizeImage(url: string, width = 600): string {
  if (!url) return url
  if (SUPABASE_STORAGE_RE.test(url)) {
    const rest = url.replace(SUPABASE_STORAGE_RE, '')
    const base = url.replace(SUPABASE_STORAGE_RE, (_m, p) =>
      p.replace('/object/public/', '/render/image/public/')
    )
    return `${base}?width=${width}&quality=80&resize=contain`
  }
  return url
}
