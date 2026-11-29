import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag, Heart, Trash2, Plus, Minus, ArrowLeft, Sparkles } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Shopping Cart',
  description: 'Review your selected sarees and proceed to checkout.',
}

export default function CartPage() {
  // Sample cart data - in production, fetch from database/user session
  const cartItems = [
    {
      id: '1',
      sareeId: 'rani-bridal-banarasi',
      variantId: 'BUN-BAN-RANI-001-RED',
      name: 'Rani Bridal Banarasi',
      color: 'Bridal Red / दुल्हन लाल',
      price: 18500,
      compareAtPrice: 22000,
      image: '/images/sarees/rani-bridal/red-main.jpg',
      quantity: 1,
      stock: 3,
    },
    {
      id: '2',
      sareeId: 'mehendi-magic-chanderi',
      variantId: 'BUN-CHA-MEH-002-GREEN',
      name: 'Mehendi Magic Chanderi',
      color: 'Mehendi Green / मेहंदी हरा',
      price: 4800,
      compareAtPrice: 5800,
      image: '/images/sarees/mehendi-magic/green-main.jpg',
      quantity: 2,
      stock: 8,
    },
  ]

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal >= 99900 ? 0 : 9900 // Free shipping above ₹999
  const total = subtotal + shipping

  return (
    <div className="min-h-screen bg-neutral-cream">
      {/* Announcement Bar */}
      <div className="bg-primary text-white py-2 text-center text-sm font-ui">
        🚚 Free shipping on orders above ₹999 | 🎁 Free fall & pico on bridal sarees | 📞 WhatsApp us: +91 98765 43210
      </div>

      {/* Header */}
      <header className="sticky top-0 z-sticky bg-white/95 backdrop-blur-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link href="/" className="flex items-center gap-2" aria-label="Bunaavika Home">
              <span className="font-display text-2xl lg:text-3xl font-bold text-primary">बुनाविका</span>
              <span className="font-heading text-xs lg:text-sm font-medium text-accent tracking-widest uppercase hidden sm:block">Bunaavika</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-8 font-ui text-sm">
              <Link href="/sarees" className="text-primary hover:text-accent transition-colors">Sarees</Link>
              <Link href="/collections" className="text-primary hover:text-accent transition-colors">Collections</Link>
              <Link href="/occasions" className="text-primary hover:text-accent transition-colors">Occasions</Link>
              <Link href="/fabrics" className="text-primary hover:text-accent transition-colors">Fabrics</Link>
              <Link href="/weavers" className="text-primary hover:text-accent transition-colors">Our Weavers</Link>
            </nav>

            <div className="flex items-center gap-4">
              <button className="relative p-2 text-primary hover:text-accent transition-colors" aria-label="Search">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </button>
              <Link href="/wishlist" className="relative p-2 text-primary hover:text-accent transition-colors" aria-label="My Trousseau">
                <Heart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
              </Link>
              <Link href="/cart" className="relative p-2 text-accent font-medium" aria-label="Cart">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">2</span>
              </Link>
              <Link href="/account" className="hidden sm:block p-2 text-primary hover:text-accent transition-colors" aria-label="Account">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Page Header */}
        <section className="py-8 lg:py-12 bg-gradient-cream border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-4">
              <Link href="/sarees" className="p-2 text-primary hover:text-accent transition-colors" aria-label="Continue Shopping">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="font-display text-3xl lg:text-4xl font-bold text-primary">Shopping Cart</h1>
                <p className="text-neutral-600">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart</p>
              </div>
            </div>
          </div>
        </section>

        {cartItems.length > 0 ? (
          <section className="py-12 lg:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="lg:grid lg:grid-cols-3 lg:gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-neutral-200">
                      <h2 className="font-heading text-lg font-semibold text-primary">Your Trousseau ({cartItems.length})</h2>
                    </div>
                    <div className="divide-y divide-neutral-200">
                      {cartItems.map((item) => (
                        <div key={item.id} className="p-6 flex flex-col sm:flex-row gap-6">
                          <div className="relative w-full sm:w-24 aspect-[3/4] flex-shrink-0 rounded-xl overflow-hidden bg-neutral-100">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <h3 className="font-heading text-lg font-semibold text-primary">{item.name}</h3>
                                <p className="text-sm text-neutral-500 mt-1">{item.color}</p>
                              </div>
                              <button className="p-2 text-neutral-400 hover:text-error transition-colors" aria-label="Remove item">
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
                              <div className="flex items-center gap-3">
                                <span className="font-heading text-xl font-bold text-primary">₹{item.price.toLocaleString()}</span>
                                {item.compareAtPrice && (
                                  <span className="text-lg text-neutral-400 line-through">₹{item.compareAtPrice.toLocaleString()}</span>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <button className="w-10 h-10 rounded-lg border border-neutral-200 flex items-center justify-center text-primary hover:bg-neutral-100 transition-colors" aria-label="Decrease quantity">
                                  <Minus className="w-5 h-5" />
                                </button>
                                <span className="w-12 text-center font-heading text-lg font-medium text-primary">{item.quantity}</span>
                                <button className="w-10 h-10 rounded-lg border border-neutral-200 flex items-center justify-center text-primary hover:bg-neutral-100 transition-colors" aria-label="Increase quantity" disabled={item.quantity >= item.stock}>
                                  <Plus className="w-5 h-5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Continue Shopping */}
                  <div className="mt-8 text-center">
                    <Link 
                      href="/sarees"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-accent text-accent font-ui font-medium transition-all hover:bg-accent hover:text-white"
                    >
                      <ArrowLeft className="w-5 h-5" />
                      Continue Shopping
                    </Link>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1 mt-8 lg:mt-0">
                  <div className="bg-white rounded-2xl border border-neutral-200 p-6 sticky top-24">
                    <h2 className="font-heading text-lg font-semibold text-primary mb-6">Order Summary</h2>
                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-neutral-600">Subtotal ({cartItems.length} items)</span>
                        <span className="font-heading font-medium text-primary">₹{subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-neutral-600">Shipping</span>
                        <span className="font-heading font-medium text-primary">
                          {shipping === 0 ? (
                            <span className="text-success">FREE</span>
                          ) : (
                            `₹${(shipping / 100).toLocaleString()}`
                          )}
                        </span>
                      </div>
                      {shipping > 0 && (
                        <p className="text-xs text-accent text-center bg-accent/10 rounded-lg p-2">
                          Add ₹{(99900 - subtotal).toLocaleString()} more for free shipping!
                        </p>
                      )}
                      <div className="border-t border-neutral-200 pt-4">
                        <div className="flex justify-between text-lg font-heading font-semibold">
                          <span className="text-primary">Total</span>
                          <span className="text-primary">₹{total.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <button className="w-full py-4 rounded-xl bg-primary text-white font-ui font-medium text-lg transition-all hover:bg-primary-light hover:shadow-gold">
                        Proceed to Checkout
                        <Sparkles className="w-5 h-5 ml-2" />
                      </button>
                      <button className="w-full py-4 rounded-xl border-2 border-accent text-accent font-ui font-medium text-lg transition-all hover:bg-accent hover:text-white">
                        Buy with UPI
                      </button>
                    </div>
                    <div className="mt-6 pt-6 border-t border-neutral-200">
                      <div className="flex items-center gap-2 text-sm text-neutral-500 mb-2">
                        <Sparkles className="w-4 h-4 text-accent" />
                        <span>Secure checkout with SSL encryption</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-neutral-500 mb-2">
                        <Sparkles className="w-4 h-4 text-accent" />
                        <span>7-day easy returns</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-neutral-500">
                        <Sparkles className="w-4 h-4 text-accent" />
                        <span>Authenticity guaranteed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="py-24 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-neutral-100 mb-8">
                <ShoppingBag className="w-12 h-12 text-neutral-400" />
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-primary mb-4">Your Trousseau is Empty</h2>
              <p className="text-lg text-neutral-600 mb-10 max-w-md mx-auto">
                Looks like you haven't added any sarees yet. Explore our collections and find your perfect drape.
              </p>
              <Link 
                href="/sarees"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-ui font-medium text-base lg:text-lg transition-all hover:bg-primary-light hover:shadow-gold"
              >
                Explore Sarees
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-primary-light border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-6" aria-label="Bunaavika Home">
                <span className="font-display text-2xl lg:text-3xl font-bold text-white">बुनाविका</span>
                <span className="font-heading text-xs lg:text-sm font-medium text-accent tracking-widest uppercase hidden sm:block">Bunaavika</span>
              </Link>
              <p className="text-primary-light/70 mb-6 max-w-xs leading-relaxed">
                Traditional roots, modern experience. Handcrafted sarees from India's finest weavers, delivered to your doorstep with love.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-primary-light/70 hover:bg-accent hover:text-primary transition-colors" aria-label="Instagram">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-3.584-.069-4.849-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-primary-light/70 hover:bg-accent hover:text-primary transition-colors" aria-label="Facebook">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-primary-light/70 hover:bg-accent hover:text-primary transition-colors" aria-label="Twitter">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-primary-light/70 hover:bg-accent hover:text-primary transition-colors" aria-label="YouTube">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">Shop</h4>
              <nav className="space-y-3">
                <Link href="/sarees" className="block text-primary-light/70 hover:text-accent transition-colors">All Sarees</Link>
                <Link href="/collections" className="block text-primary-light/70 hover:text-accent transition-colors">Collections</Link>
                <Link href="/occasions" className="block text-primary-light/70 hover:text-accent transition-colors">By Occasion</Link>
                <Link href="/fabrics" className="block text-primary-light/70 hover:text-accent transition-colors">By Fabric</Link>
                <Link href="/weavers" className="block text-primary-light/70 hover:text-accent transition-colors">Our Weavers</Link>
                <Link href="/new-arrivals" className="block text-primary-light/70 hover:text-accent transition-colors">New Arrivals</Link>
                <Link href="/bestsellers" className="block text-primary-light/70 hover:text-accent transition-colors">Bestsellers</Link>
              </nav>
            </div>

            <div>
              <h4 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">Support</h4>
              <nav className="space-y-3">
                <Link href="/contact" className="block text-primary-light/70 hover:text-accent transition-colors">Contact Us</Link>
                <Link href="/faq" className="block text-primary-light/70 hover:text-accent transition-colors">FAQs</Link>
                <Link href="/shipping" className="block text-primary-light/70 hover:text-accent transition-colors">Shipping Info</Link>
                <Link href="/returns" className="block text-primary-light/70 hover:text-accent transition-colors">Returns & Exchanges</Link>
                <Link href="/size-guide" className="block text-primary-light/70 hover:text-accent transition-colors">Size Guide</Link>
                <Link href="/blouse-guide" className="block text-primary-light/70 hover:text-accent transition-colors">Blouse Measurement Guide</Link>
                <Link href="/care-guide" className="block text-primary-light/70 hover:text-accent transition-colors">Saree Care Guide</Link>
              </nav>
            </div>

            <div>
              <h4 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">Company</h4>
              <nav className="space-y-3">
                <Link href="/about" className="block text-primary-light/70 hover:text-accent transition-colors">About Bunaavika</Link>
                <Link href="/our-story" className="block text-primary-light/70 hover:text-accent transition-colors">Our Story</Link>
                <Link href="/sustainability" className="block text-primary-light/70 hover:text-accent transition-colors">Sustainability</Link>
                <Link href="/weaver-welfare" className="block text-primary-light/70 hover:text-accent transition-colors">Weaver Welfare</Link>
                <Link href="/careers" className="block text-primary-light/70 hover:text-accent transition-colors">Careers</Link>
                <Link href="/press" className="block text-primary-light/70 hover:text-accent transition-colors">Press</Link>
              </nav>
            </div>

            <div>
              <h4 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">Policies</h4>
              <nav className="space-y-3">
                <Link href="/privacy" className="block text-primary-light/70 hover:text-accent transition-colors">Privacy Policy</Link>
                <Link href="/terms" className="block text-primary-light/70 hover:text-accent transition-colors">Terms of Service</Link>
                <Link href="/refund" className="block text-primary-light/70 hover:text-accent transition-colors">Refund Policy</Link>
                <Link href="/shipping-policy" className="block text-primary-light/70 hover:text-accent transition-colors">Shipping Policy</Link>
                <Link href="/gdpr" className="block text-primary-light/70 hover:text-accent transition-colors">GDPR Compliance</Link>
              </nav>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-neutral-800 flex flex-col lg:flex-row items-center justify-between gap-4">
            <p className="text-primary-light/50 text-sm">
              © {new Date().getFullYear()} Bunaavika. Made with ❤️ in India. 
              <span className="hidden sm:inline">Traditional roots, modern experience.</span>
            </p>
            <div className="flex items-center gap-6 text-sm text-primary-light/50">
              <span>🇮🇳 Made in India</span>
              <span>🤝 Fair Trade</span>
              <span>🌿 Sustainable</span>
              <span>🏷️ GI Tag Certified</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}