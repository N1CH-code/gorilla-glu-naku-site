'use client'

import { useState, useEffect } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Section } from '@/components/ui/section'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, X, Plus, Minus, ShoppingCart, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import { optimizeImage } from '@/lib/images'

interface Product {
  id: string
  name: string
  description?: string
  price: number
  currency: string
  images?: string[]
  sizes?: string[]
  preorder?: boolean
  composition?: string
  country?: string
}

export default function MerchPage() {
  const locale = useLocale()
  const t = useTranslations('merch')
  const isRu = locale === 'ru'
  const { items, addItem, removeItem, updateQuantity, clearCart, total, itemCount } = useCart()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)
  const [detailProduct, setDetailProduct] = useState<Product | null>(null)
  const [detailImageIndex, setDetailImageIndex] = useState(0)
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({})
  const [galleryIndex, setGalleryIndex] = useState<Record<string, number>>({})
  const [showCart, setShowCart] = useState(false)
  const [showOrderForm, setShowOrderForm] = useState(false)
  const [orderForm, setOrderForm] = useState({ name: '', email: '', phone: '', address: '', city: '', country: '', postal_code: '' })
  const [orderStatus, setOrderStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  useEffect(() => {
    fetch('/api/products/public')
      .then((res) => res.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false))
    if (window.location.search.includes('cart=1')) {
      setShowCart(true)
    }
  }, [])

  const handleAddToCart = (product: Product) => {
    const size = selectedSizes[product.id]
    if (!size) return
    addItem({
      product_id: product.id,
      name: product.name,
      price: product.price,
      currency: product.currency as 'USD' | 'RUB',
      size,
      quantity: 1,
      image: Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : '',
    })
    setSelectedProduct(null)
    setShowCart(true)
  }

  const handleCheckout = () => {
    setShowOrderForm(true)
  }

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault()
    setOrderStatus('sending')
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: orderForm.name,
          customer_email: orderForm.email,
          customer_phone: orderForm.phone,
          items: items.map((i) => ({ product_id: i.product_id, name: i.name, price: i.price, size: i.size, quantity: i.quantity })),
          total: Number(total.toFixed(2)),
          currency: items[0]?.currency || 'USD',
          address: orderForm.address,
          city: orderForm.city,
          country: orderForm.country,
          postal_code: orderForm.postal_code,
          payment_status: 'pending',
          shipping_status: 'pending',
        }),
      })
      if (!res.ok) throw new Error('Order failed')
      setOrderStatus('success')
      clearCart()
      setTimeout(() => { setShowOrderForm(false); setOrderStatus('idle') }, 3000)
    } catch {
      setOrderStatus('error')
    }
  }

  return (
    <>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-4">{t('title')}</Badge>
            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-none">
              {isRu ? 'Мерч' : 'Merch'}
            </h1>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="flex justify-end mb-8">
          <button onClick={() => setShowCart(!showCart)} className="relative p-3 border border-border hover:border-accent transition-colors rounded-xl">
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-accent text-white text-xs font-bold rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
        </div>

        <AnimatePresence>
          {showCart && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-12 p-6 bg-dark-3 border border-border rounded-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-heading font-bold">{t('cart')}</h3>
                {items.length > 0 && (
                  <button onClick={clearCart} className="text-xs text-muted hover:text-accent transition-colors">
                    {t('remove')} all
                  </button>
                )}
              </div>

              {items.length === 0 ? (
                <p className="text-muted text-sm">{t('empty_cart')}</p>
              ) : (
                <div className="space-y-4">
                  {items.map((item, i) => (
                    <div key={`${item.product_id}-${item.size}`} className="flex items-center justify-between gap-4 p-4 bg-dark-2 border border-border rounded-xl">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        {item.image && (
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-dark flex-shrink-0">
                            <img src={optimizeImage(item.image, 150)} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-medium truncate">{item.name}</p>
                          <p className="text-xs text-muted">{t('size')}: {item.size}</p>
                          <p className="text-sm text-accent font-bold">{formatPrice(item.price, item.currency)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button onClick={() => updateQuantity(item.product_id, item.size, Math.max(1, item.quantity - 1))} className="p-1 hover:text-accent">
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-sm font-bold w-6 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product_id, item.size, item.quantity + 1)} className="p-1 hover:text-accent">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button onClick={() => removeItem(item.product_id, item.size)} className="p-2 text-muted hover:text-red-400 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="font-heading font-bold">{t('total')}</span>
                    <span className="text-xl font-heading font-bold text-accent">{formatPrice(total, items[0]?.currency || 'USD')}</span>
                  </div>

                  <Button onClick={handleCheckout} className="w-full gap-2 mt-4">
                    <ShoppingBag className="w-5 h-5" />
                    {t('checkout')}
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-8">
            {products.length === 0 ? (
              <p className="text-muted col-span-full">{t('empty_cart')}</p>
            ) : (
              products.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  onClick={() => { setDetailProduct(product); setDetailImageIndex(galleryIndex[product.id] || 0) }}
                  className="group bg-dark-3 border border-border rounded-2xl overflow-hidden hover:border-accent/30 transition-all cursor-pointer"
                >
                  <div className="aspect-[4/3] bg-dark-2 flex items-center justify-center overflow-hidden relative">
                    {product.images && product.images.length > 0 ? (
                      <img
                        src={optimizeImage(product.images[galleryIndex[product.id] || 0], 600)}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <ShoppingBag className="w-20 h-20 text-muted" />
                    )}
                    {product.images && product.images.length > 1 && (
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                        {product.images.map((_, ii) => (
                          <div
                            key={ii}
                            className={`w-2 h-2 rounded-full transition-colors ${
                              (galleryIndex[product.id] || 0) === ii ? 'bg-white' : 'bg-white/40'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-heading font-bold">{product.name}</h3>
                        <p className="text-lg font-bold text-accent mt-1">
                          {formatPrice(product.price, product.currency as 'USD' | 'RUB')}
                        </p>
                      </div>
                      {product.preorder && (
                        <Badge variant="warning">{t('preorder')}</Badge>
                      )}
                    </div>

                    <p className="text-sm text-muted mb-4 line-clamp-2">{product.description}</p>

                    {product.preorder && (
                      <p className="text-xs text-muted mb-4">
                        {isRu ? 'Этот товар доступен по предзаказу' : 'Preorder item'}
                      </p>
                    )}

                    {product.composition && (
                      <p className="text-xs text-muted mb-1">{product.composition}</p>
                    )}

                    {product.country && (
                      <p className="text-xs text-muted mb-4">{product.country}</p>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}
      </Section>

      {/* PRODUCT DETAIL MODAL */}
      <AnimatePresence>
        {detailProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailProduct(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-2 border border-border rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative">
                {detailProduct.images && detailProduct.images.length > 0 ? (
                  <div className="relative bg-dark">
                    <img
                      src={optimizeImage(detailProduct.images[detailImageIndex], 1200)}
                      alt={detailProduct.name}
                      className="w-full aspect-[4/3] object-cover"
                    />
                    {detailProduct.images.length > 1 && (
                      <>
                        <button
                          onClick={() => setDetailImageIndex(
                            detailImageIndex === 0 ? detailProduct.images!.length - 1 : detailImageIndex - 1
                          )}
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
                        >
                          <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                          onClick={() => setDetailImageIndex(
                            detailImageIndex === detailProduct.images!.length - 1 ? 0 : detailImageIndex + 1
                          )}
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
                        >
                          <ChevronRight className="w-6 h-6" />
                        </button>
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                          {detailProduct.images.map((_, ii) => (
                            <button
                              key={ii}
                              onClick={() => setDetailImageIndex(ii)}
                              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                                detailImageIndex === ii ? 'bg-white' : 'bg-white/40 hover:bg-white/60'
                              }`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="aspect-square bg-dark flex items-center justify-center">
                    <ShoppingBag className="w-24 h-24 text-muted" />
                  </div>
                )}
                <button
                  onClick={() => setDetailProduct(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h2 className="text-3xl font-heading font-bold">{detailProduct.name}</h2>
                    <p className="text-2xl font-bold text-accent mt-2">
                      {formatPrice(detailProduct.price, detailProduct.currency as 'USD' | 'RUB')}
                    </p>
                  </div>
                  {detailProduct.preorder && (
                    <Badge variant="warning">{t('preorder')}</Badge>
                  )}
                </div>

                {detailProduct.description && (
                  <p className="text-muted mb-6">{detailProduct.description}</p>
                )}

                {detailProduct.preorder && (
                  <p className="text-sm text-muted mb-4">
                    {isRu ? 'Этот товар доступен по предзаказу' : 'Preorder item'}
                  </p>
                )}

                {detailProduct.composition && (
                  <p className="text-sm text-muted mb-1">
                    <span className="font-bold text-white">{isRu ? 'Состав' : 'Composition'}:</span> {detailProduct.composition}
                  </p>
                )}

                {detailProduct.country && (
                  <p className="text-sm text-muted mb-6">
                    <span className="font-bold text-white">{isRu ? 'Страна' : 'Country'}:</span> {detailProduct.country}
                  </p>
                )}

                {Array.isArray(detailProduct.sizes) && detailProduct.sizes.length > 0 && (
                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted mb-3">{t('size')}</p>
                    <div className="flex flex-wrap gap-2">
                      {detailProduct.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSizes({ ...selectedSizes, [detailProduct.id]: size })}
                          className={`px-5 py-2.5 text-sm border transition-colors ${
                            selectedSizes[detailProduct.id] === size
                              ? 'border-accent bg-accent/10 text-accent'
                              : 'border-border hover:border-accent/50'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <Button
                  onClick={() => {
                    if (Array.isArray(detailProduct.sizes) && detailProduct.sizes.length > 0 && !selectedSizes[detailProduct.id]) return
                    addItem({
                      product_id: detailProduct.id,
                      name: detailProduct.name,
                      price: detailProduct.price,
                      currency: detailProduct.currency as 'USD' | 'RUB',
                      size: selectedSizes[detailProduct.id] || 'one size',
                      quantity: 1,
                      image: Array.isArray(detailProduct.images) && detailProduct.images.length > 0 ? detailProduct.images[0] : '',
                    })
                    setDetailProduct(null)
                    setShowCart(true)
                  }}
                  className="w-full gap-2 text-lg py-4"
                  size="lg"
                >
                  <ShoppingBag className="w-5 h-5" />
                  {t('add_to_cart')}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ORDER FORM MODAL */}
      <AnimatePresence>
        {showOrderForm && items.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-dark-2 border border-border rounded-2xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-heading font-bold">{t('order_form')}</h2>
                <button onClick={() => setShowOrderForm(false)} className="p-2 hover:text-accent">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form className="space-y-4" onSubmit={handlePlaceOrder}>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">{t('name')}</label>
                  <input value={orderForm.name} onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })} className="w-full px-4 py-3 bg-dark-3 border border-border text-white placeholder:text-muted hover:border-accent/50 focus:border-accent focus:outline-none transition-colors" required />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">{t('email')}</label>
                  <input type="email" value={orderForm.email} onChange={(e) => setOrderForm({ ...orderForm, email: e.target.value })} className="w-full px-4 py-3 bg-dark-3 border border-border text-white placeholder:text-muted hover:border-accent/50 focus:border-accent focus:outline-none transition-colors" required />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">{t('phone')}</label>
                  <input value={orderForm.phone} onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })} className="w-full px-4 py-3 bg-dark-3 border border-border text-white placeholder:text-muted hover:border-accent/50 focus:border-accent focus:outline-none transition-colors" />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">{t('address')}</label>
                  <input value={orderForm.address} onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })} className="w-full px-4 py-3 bg-dark-3 border border-border text-white placeholder:text-muted hover:border-accent/50 focus:border-accent focus:outline-none transition-colors" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">{t('city')}</label>
                    <input value={orderForm.city} onChange={(e) => setOrderForm({ ...orderForm, city: e.target.value })} className="w-full px-4 py-3 bg-dark-3 border border-border text-white placeholder:text-muted hover:border-accent/50 focus:border-accent focus:outline-none transition-colors" required />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">{t('country_order')}</label>
                    <input value={orderForm.country} onChange={(e) => setOrderForm({ ...orderForm, country: e.target.value })} className="w-full px-4 py-3 bg-dark-3 border border-border text-white placeholder:text-muted hover:border-accent/50 focus:border-accent focus:outline-none transition-colors" required />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">{t('postal_code')}</label>
                  <input value={orderForm.postal_code} onChange={(e) => setOrderForm({ ...orderForm, postal_code: e.target.value })} className="w-full px-4 py-3 bg-dark-3 border border-border text-white placeholder:text-muted hover:border-accent/50 focus:border-accent focus:outline-none transition-colors" />
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold">{t('total')}</span>
                    <span className="text-xl font-heading font-bold text-accent">
                      {formatPrice(total, items[0]?.currency || 'USD')}
                    </span>
                  </div>
                  {orderStatus === 'success' ? (
                    <p className="text-green-500 text-center font-medium">{t('order_success') || 'Order placed!'}</p>
                  ) : orderStatus === 'error' ? (
                    <p className="text-red-500 text-center font-medium">Error placing order. Try again.</p>
                  ) : (
                    <Button type="submit" className="w-full gap-2" disabled={orderStatus === 'sending'}>
                      <ShoppingBag className="w-5 h-5" />
                      {orderStatus === 'sending' ? 'Processing...' : t('place_order')}
                    </Button>
                  )}
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAQ */}
      <Section className="bg-dark-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-heading font-bold mb-8">{t('faq_title')}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { q: isRu ? 'Доставка' : 'Shipping', a: t('faq_shipping') },
              { q: isRu ? 'Возврат' : 'Returns', a: t('faq_returns') },
              { q: isRu ? 'Сроки' : 'Delivery', a: t('faq_delivery') },
            ].map((faq, i) => (
              <div key={i} className="p-6 bg-dark-3 border border-border rounded-xl">
                <h3 className="font-bold mb-2">{faq.q}</h3>
                <p className="text-sm text-muted">{faq.a}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </Section>
    </>
  )
}
