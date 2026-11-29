import { Metadata } from 'next'
import Link from 'next/link'
import { ShoppingBag, Heart, User, Package, CreditCard, Settings, LogOut, ArrowLeft, Sparkles, MapPin, Calendar, Star } from 'lucide-react'

export const metadata: Metadata = {
  title: 'My Account',
  description: 'Manage your Bunaavika account, orders, wishlist, and preferences.',
}

export default function AccountPage() {
  // Sample user data - in production, fetch from session/database
  const user = {
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 98765 43210',
    memberSince: 'January 2024',
    ordersCount: 3,
    wishlistCount: 5,
    addressesCount: 2,
  }

  const recentOrders = [
    {
      id: 'ORD-2024-001',
      date: '2024-01-15',
      status: 'Delivered',
      total: 23300,
      items: 2,
    },
    {
      id: 'ORD-2024-002',
      date: '2024-02-20',
      status: 'Shipped',
      total: 4800,
      items: 1,
    },
    {
      id: 'ORD-2024-003',
      date: '2024-03-10',
      status: 'Processing',
      total: 18500,
      items: 1,
    },
  ]

  const addresses = [
    {
      id: '1',
      name: 'Priya Sharma',
      phone: '+91 98765 43210',
      addressLine1: '123 MG Road',
      addressLine2: 'Near Central Mall',
      city: 'Mumbai',
      state: 'Maharashtra',
      postalCode: '400001',
      country: 'India',
      isDefault: true,
      type: 'HOME',
    },
    {
      id: '2',
      name: 'Priya Sharma',
      phone: '+91 98765 43210',
      addressLine1: '456 Brigade Road',
      city: 'Bangalore',
      state: 'Karnataka',
      postalCode: '560001',
      country: 'India',
      isDefault: false,
      type: 'WORK',
    },
  ]

  const navItems = [
    { href: '/account', label: 'Dashboard', icon: User, active: true },
    { href: '/account/orders', label: 'My Orders', icon: Package, active: false },
    { href: '/account/wishlist', label: 'My Trousseau', icon: Heart, active: false },
    { href: '/account/addresses', label: 'Addresses', icon: MapPin, active: false },
    { href: '/account/payments', label: 'Payment Methods', icon: CreditCard, active: false },
    { href: '/account/settings', label: 'Settings', icon: Settings, active: false },
  ]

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
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">5</span>
              </Link>
              <Link href="/cart" className="relative p-2 text-primary hover:text-accent transition-colors" aria-label="Cart">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">2</span>
              </Link>
              <Link href="/account" className="hidden sm:block p-2 text-accent font-medium" aria-label="Account">
                <User className="w-5 h-5" />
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
              <Link href="/" className="p-2 text-primary hover:text-accent transition-colors" aria-label="Home">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="font-display text-3xl lg:text-4xl font-bold text-primary">My Account</h1>
                <p className="text-neutral-600">Welcome back, {user.name}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-4 lg:gap-8">
              {/* Sidebar Navigation */}
              <aside className="lg:col-span-1">
                <div className="bg-white rounded-2xl border border-neutral-200 p-6 sticky top-24">
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-neutral-200">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                      <User className="w-8 h-8 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-primary">{user.name}</h3>
                      <p className="text-sm text-neutral-500">{user.email}</p>
                    </div>
                  </div>

                  <nav className="space-y-1">
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-ui transition-colors ${
                          item.active
                            ? 'bg-accent/10 text-accent font-medium'
                            : 'text-primary hover:bg-neutral-100 hover:text-accent'
                        }`}
                      >
                        <item.icon className="w-5 h-5" />
                        {item.label}
                      </Link>
                    ))}
                  </nav>

                  <div className="mt-6 pt-6 border-t border-neutral-200">
                    <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-ui text-error hover:bg-error/10 transition-colors w-full">
                      <LogOut className="w-5 h-5" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </aside>

              {/* Main Content */}
              <div className="lg:col-span-3 mt-8 lg:mt-0 space-y-8">
                {/* Profile Overview */}
                <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
                  <div className="px-6 py-4 border-b border-neutral-200 bg-neutral-50">
                    <h2 className="font-heading text-lg font-semibold text-primary flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-accent" />
                      Account Overview
                    </h2>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="p-4 rounded-xl bg-neutral-50">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                            <Package className="w-5 h-5 text-accent" />
                          </div>
                          <div>
                            <p className="text-sm text-neutral-500">Total Orders</p>
                            <p className="font-heading text-2xl font-bold text-primary">{user.ordersCount}</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl bg-neutral-50">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                            <Heart className="w-5 h-5 text-accent" />
                          </div>
                          <div>
                            <p className="text-sm text-neutral-500">Saved Sarees</p>
                            <p className="font-heading text-2xl font-bold text-primary">{user.wishlistCount}</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl bg-neutral-50">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                            <MapPin className="w-5 h-5 text-accent" />
                          </div>
                          <div>
                            <p className="text-sm text-neutral-500">Saved Addresses</p>
                            <p className="font-heading text-2xl font-bold text-primary">{user.addressesCount}</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl bg-neutral-50">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-accent" />
                          </div>
                          <div>
                            <p className="text-sm text-neutral-500">Member Since</p>
                            <p className="font-heading text-xl font-bold text-primary">{user.memberSince}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
                  <div className="px-6 py-4 border-b border-neutral-200 bg-neutral-50 flex items-center justify-between">
                    <h2 className="font-heading text-lg font-semibold text-primary flex items-center gap-2">
                      <Package className="w-5 h-5 text-accent" />
                      Recent Orders
                    </h2>
                    <Link href="/account/orders" className="text-sm text-accent font-ui hover:underline">View All</Link>
                  </div>
                  <div className="divide-y divide-neutral-200">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg bg-neutral-100 flex items-center justify-center">
                            <Package className="w-6 h-6 text-neutral-400" />
                          </div>
                          <div>
                            <p className="font-heading text-base font-medium text-primary">{order.id}</p>
                            <p className="text-sm text-neutral-500">{new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6 sm:gap-8">
                          <div className="text-center sm:text-left">
                            <p className="text-sm text-neutral-500">Items</p>
                            <p className="font-heading font-medium text-primary">{order.items}</p>
                          </div>
                          <div className="text-center sm:text-left">
                            <p className="text-sm text-neutral-500">Total</p>
                            <p className="font-heading font-semibold text-primary">₹{order.total.toLocaleString()}</p>
                          </div>
                          <div className="text-center sm:text-left">
                            <p className="text-sm text-neutral-500">Status</p>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-ui font-medium ${
                              order.status === 'Delivered' ? 'bg-success/10 text-success' :
                              order.status === 'Shipped' ? 'bg-accent/10 text-accent' :
                              'bg-primary/10 text-primary'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                          <Link 
                            href={`/account/orders/${order.id}`}
                            className="text-sm text-accent font-ui hover:underline"
                          >
                            View Details
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Saved Addresses */}
                <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
                  <div className="px-6 py-4 border-b border-neutral-200 bg-neutral-50 flex items-center justify-between">
                    <h2 className="font-heading text-lg font-semibold text-primary flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-accent" />
                      Saved Addresses
                    </h2>
                    <Link href="/account/addresses" className="text-sm text-accent font-ui hover:underline">Manage All</Link>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {addresses.map((address) => (
                        <div key={address.id} className={`p-4 rounded-xl border-2 ${address.isDefault ? 'border-accent bg-accent/5' : 'border-neutral-200 hover:border-accent/50'}`}>
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded text-xs font-ui font-medium bg-neutral-100 text-primary capitalize">{address.type.toLowerCase()}</span>
                              {address.isDefault && (
                                <span className="px-2 py-0.5 rounded text-xs font-ui font-medium bg-accent/10 text-accent">Default</span>
                              )}
                            </div>
                          </div>
                          <p className="font-heading text-base font-medium text-primary mb-1">{address.name}</p>
                          <p className="text-sm text-neutral-500 mb-1">{address.phone}</p>
                          <p className="text-sm text-neutral-500 mb-1">{address.addressLine1}</p>
                          {address.addressLine2 && <p className="text-sm text-neutral-500 mb-1">{address.addressLine2}</p>}
                          <p className="text-sm text-neutral-500 mb-1">{address.city}, {address.state} - {address.postalCode}</p>
                          <p className="text-sm text-neutral-500">{address.country}</p>
                          <div className="mt-4 flex gap-2">
                            <button className="flex-1 px-3 py-2 border border-neutral-200 rounded-lg text-primary text-sm font-ui hover:bg-neutral-100 transition-colors">Edit</button>
                            {!address.isDefault && (
                              <button className="flex-1 px-3 py-2 border border-accent text-accent rounded-lg text-sm font-ui hover:bg-accent/10 transition-colors">Set Default</button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 text-center">
                      <Link href="/account/addresses/new" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-accent text-accent font-ui font-medium transition-all hover:bg-accent hover:text-white">
                        <MapPin className="w-5 h-5" />
                        Add New Address
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
                  <div className="px-6 py-4 border-b border-neutral-200 bg-neutral-50">
                    <h2 className="font-heading text-lg font-semibold text-primary flex items-center gap-2">
                      <Star className="w-5 h-5 text-accent" />
                      Quick Actions
                    </h2>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <Link href="/sarees" className="p-4 rounded-xl border border-neutral-200 hover:border-accent hover:bg-accent/5 transition-all text-center">
                        <Sparkles className="w-10 h-10 text-accent mx-auto mb-3" />
                        <p className="font-heading font-medium text-primary">Explore Sarees</p>
                        <p className="text-sm text-neutral-500 mt-1">Discover new collections</p>
                      </Link>
                      <Link href="/wishlist" className="p-4 rounded-xl border border-neutral-200 hover:border-accent hover:bg-accent/5 transition-all text-center">
                        <Heart className="w-10 h-10 text-accent mx-auto mb-3" />
                        <p className="font-heading font-medium text-primary">My Trousseau</p>
                        <p className="text-sm text-neutral-500 mt-1">View saved sarees</p>
                      </Link>
                      <Link href="/cart" className="p-4 rounded-xl border border-neutral-200 hover:border-accent hover:bg-accent/5 transition-all text-center">
                        <ShoppingBag className="w-10 h-10 text-accent mx-auto mb-3" />
                        <p className="font-heading font-medium text-primary">Shopping Cart</p>
                        <p className="text-sm text-neutral-500 mt-1">Complete your purchase</p>
                      </Link>
                      <Link href="/account/orders" className="p-4 rounded-xl border border-neutral-200 hover:border-accent hover:bg-accent/5 transition-all text-center">
                        <Package className="w-10 h-10 text-accent mx-auto mb-3" />
                        <p className="font-heading font-medium text-primary">Order History</p>
                        <p className="text-sm text-neutral-500 mt-1">Track your orders</p>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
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