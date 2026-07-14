'use client'

import { useEffect, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Edit2, Trash2, X, Upload, Loader2 } from 'lucide-react'
import { optimizeImage } from '@/lib/images'

interface Product {
  id: string
  name: string
  description?: string
  price: number
  currency: string
  composition?: string
  country_of_origin?: string
  images?: string[]
  sizes?: string[]
  stock?: number
  preorder?: boolean
  visible?: boolean
  created_at: string
}

const defaultForm = {
  name: '',
  description: '',
  price: '',
  currency: 'USD',
  composition: '',
  country_of_origin: '',
  images: [] as string[],
  sizes: '',
  stock: '',
  preorder: false,
  visible: true,
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(defaultForm)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/products')
      if (!res.ok) throw new Error('Failed to load')
      const data = await res.json()
      setProducts(Array.isArray(data) ? data : [])
    } catch { setProducts([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { load() }, [load])

  function getPayload() {
    const payload: Record<string, any> = {
      name: form.name,
      price: parseFloat(form.price) || 0,
      currency: form.currency,
      preorder: form.preorder,
      visible: form.visible,
    }
    if (form.description) payload.description = form.description
    if (form.composition) payload.composition = form.composition
    if (form.country_of_origin) payload.country_of_origin = form.country_of_origin
    if (form.stock) payload.stock = parseInt(form.stock, 10) || 0
    if (form.sizes) payload.sizes = form.sizes.split(',').map((s: string) => s.trim()).filter(Boolean)
    if (form.images.length > 0) payload.images = form.images
    return payload
  }

  async function handleSave() {
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      const res = editingId
        ? await fetch(`/api/products/${editingId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(getPayload()) })
        : await fetch('/api/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(getPayload()) })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Save failed')
      }
      setSuccess('Saved!')
      handleCancel()
      await load()
    } catch (e: any) {
      setError(e.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this product?')) return
    setError('')
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Delete failed')
      await load()
    } catch (e: any) {
      setError(e.message)
    }
  }

  function handleEdit(p: Product) {
    setForm({
      name: p.name,
      description: p.description || '',
      price: String(p.price),
      currency: p.currency || 'USD',
      composition: p.composition || '',
      country_of_origin: p.country_of_origin || '',
      images: Array.isArray(p.images) ? p.images : [],
      sizes: Array.isArray(p.sizes) ? p.sizes.join(', ') : '',
      stock: p.stock != null ? String(p.stock) : '',
      preorder: p.preorder || false,
      visible: p.visible !== false,
    })
    setEditingId(p.id)
    setShowForm(true)
  }

  const [uploading, setUploading] = useState(false)

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch('/api/upload', { method: 'POST', body: fd })
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}))
        throw new Error(errBody.error || `Upload failed (${res.status})`)
      }
      const data = await res.json()
      setForm({ ...form, images: [...form.images, data.url] })
    } catch (e: any) {
      setError(e.message)
    }
    setUploading(false)
    // reset the input so the same file can be re-selected
    e.target.value = ''
  }

  function removeImage(url: string) {
    setForm({ ...form, images: form.images.filter((i) => i !== url) })
  }

  function handleCancel() {
    setShowForm(false)
    setEditingId(null)
    setForm(defaultForm)
  }

  if (loading) return <div className="text-muted">Loading...</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-heading font-bold">Products</h1>
        <Button onClick={() => { setShowForm(true); setEditingId(null); setForm(defaultForm) }} size="sm" className="gap-2">
          <Plus className="w-4 h-4" /> Add Product
        </Button>
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}
      {success && <p className="text-green-500 mb-4">{success}</p>}

      {showForm && (
        <div className="mb-8 p-6 bg-dark-3 border border-border rounded-xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-heading font-bold">{editingId ? 'Edit Product' : 'New Product'}</h2>
            <button onClick={handleCancel} className="text-muted hover:text-white"><X className="w-5 h-5" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Name</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Price</label>
              <input type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Description</label>
              <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white resize-none" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Composition</label>
              <input value={form.composition} onChange={(e) => setForm({ ...form, composition: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Country of Origin</label>
              <input value={form.country_of_origin} onChange={(e) => setForm({ ...form, country_of_origin: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Sizes (comma separated)</label>
              <input value={form.sizes} onChange={(e) => setForm({ ...form, sizes: e.target.value })} placeholder="S, M, L, XL" className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Stock</label>
              <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Currency</label>
              <select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white">
                <option value="USD">USD</option>
                <option value="RUB">RUB</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Images (click to remove)</label>
              <div className="flex flex-wrap gap-3 mb-3">
                {form.images.map((url, i) => (
                  <div key={i} className="relative w-24 h-24 rounded-lg overflow-hidden border border-border group cursor-pointer" onClick={() => removeImage(url)}>
                    <img src={optimizeImage(url, 200)} alt="" className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <X className="w-5 h-5 text-white" />
                    </div>
                  </div>
                ))}
              </div>
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-dark-2 border border-border hover:border-accent/50 cursor-pointer transition-colors text-sm rounded-lg">
                {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                {uploading ? 'Uploading...' : 'Upload Image'}
                <input type="file" accept="image/*" onChange={handleUpload} className="hidden" disabled={uploading} />
              </label>
              <p className="text-xs text-muted mt-2">Upload as many photos as you want</p>
            </div>
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={form.preorder} onChange={(e) => setForm({ ...form, preorder: e.target.checked })} className="accent-accent" />
                <span className="text-sm">Preorder</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={form.visible} onChange={(e) => setForm({ ...form, visible: e.target.checked })} className="accent-accent" />
                <span className="text-sm">Visible</span>
              </label>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <Button onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save'}</Button>
            <Button variant="ghost" onClick={handleCancel}>Cancel</Button>
          </div>
        </div>
      )}

      <div className="bg-dark-3 border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Product</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Price</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Stock</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Sizes</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Preorder</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Visible</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr><td colSpan={7} className="p-8 text-center text-muted">No products yet</td></tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="border-b border-border/50 hover:bg-dark-2/50">
                    <td className="p-4 font-medium">{p.name}</td>
                    <td className="p-4">{p.currency} {p.price}</td>
                    <td className="p-4">{p.stock ?? '—'}</td>
                    <td className="p-4 text-muted">{Array.isArray(p.sizes) ? p.sizes.join(', ') : '—'}</td>
                    <td className="p-4">{p.preorder ? <Badge variant="warning">Preorder</Badge> : <span className="text-muted">—</span>}</td>
                    <td className="p-4">{p.visible !== false ? <Badge variant="success">Visible</Badge> : <Badge variant="default">Hidden</Badge>}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(p)} className="p-2 text-muted hover:text-accent transition-colors"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(p.id)} className="p-2 text-muted hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
