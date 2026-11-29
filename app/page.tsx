import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag, Sparkles, Truck, Shield, Heart, MessageSquare, Globe, Mail, Video } from 'lucide-react'
import { getFeaturedSarees, getCategories, getFeaturedWeaver } from '@/lib/data'

export const dynamic = 'force-dynamic'

export default async function Home() {
  // Fetch data from database
  const [featuredSarees, categories, weaver] = await Promise.all([
    getFeaturedSarees(6),
    getCategories(),
    getFeaturedWeaver()
  ])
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
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2" aria-label="Bunaavika Home">
              <span className="font-display text-2xl lg:text-3xl font-bold text-primary">बुनाविका</span>
              <span className="font-heading text-xs lg:text-sm font-medium text-accent tracking-widest uppercase hidden sm:block">Bunaavika</span>
            </Link>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center gap-8 font-ui text-sm">
              <Link href="/sarees" className="text-primary hover:text-accent transition-colors">Sarees</Link>
              <Link href="/collections" className="text-primary hover:text-accent transition-colors">Collections</Link>
              <Link href="/occasions" className="text-primary hover:text-accent transition-colors">Occasions</Link>
              <Link href="/fabrics" className="text-primary hover:text-accent transition-colors">Fabrics</Link>
              <Link href="/weavers" className="text-primary hover:text-accent transition-colors">Our Weavers</Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-primary hover:text-accent transition-colors" aria-label="Search">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </button>
              <Link href="/wishlist" className="relative p-2 text-primary hover:text-accent transition-colors" aria-label="My Trousseau">
                <Heart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
              </Link>
              <Link href="/cart" className="relative p-2 text-primary hover:text-accent transition-colors" aria-label="Cart">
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
        {/* Hero Section */}
        <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center overflow-hidden bg-gradient-cream">
          <div className="absolute inset-0 bg-[url('/images/hero-pattern.svg')] opacity-5" aria-hidden="true" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-ui mb-6 animate-drape">
                🌸 New Collection: Festive 2025 Now Live
              </span>
              
              <h1 className="font-display text-5xl lg:text-7xl font-bold text-primary leading-tight mb-6 text-balance">
                Where every thread tells a story,<br />
                <span className="text-accent">every drape honors heritage.</span>
              </h1>
              
              <p className="text-lg lg:text-xl text-neutral-600 mb-10 max-w-xl leading-relaxed">
                Bunaavika brings you handcrafted sarees from India's finest weaving traditions. 
                Each piece carries the soul of its weaver, the legacy of its region, and the promise of timeless beauty.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link 
                  href="/sarees" 
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-ui font-medium text-base lg:text-lg transition-all hover:bg-primary-light hover:shadow-gold"
                >
                  Explore Sarees
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link>
                <Link 
                  href="/weavers" 
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-accent text-accent font-ui font-medium text-base lg:text-lg transition-all hover:bg-accent hover:text-white"
                >
                  Meet Our Weavers
                </Link>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-neutral-cream to-transparent pointer-events-none" aria-hidden="true" />
        </section>

        {/* Trust Indicators */}
        <section className="py-12 lg:py-16 border-y border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div className="p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4">
                  <Truck className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-primary mb-1">Free Shipping</h3>
                <p className="text-sm text-neutral-500">On orders above ₹999</p>
              </div>
              <div className="p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4">
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-primary mb-1">Authenticity Guaranteed</h3>
                <p className="text-sm text-neutral-500">GI Tag & Silk Mark certified</p>
              </div>
              <div className="p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-primary mb-1">Easy Returns</h3>
                <p className="text-sm text-neutral-500">7-day hassle-free returns</p>
              </div>
              <div className="p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-primary mb-1">Weaver Direct</h3>
                <p className="text-sm text-neutral-500">Fair wages, authentic craft</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Sarees */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-primary mb-2">Featured Sarees</h2>
                <p className="text-neutral-600">Handpicked from our founding weavers' collection</p>
              </div>
              <Link href="/sarees" className="inline-flex items-center gap-2 text-accent font-ui font-medium hover:underline">
                View All
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredSarees.map((saree) => {
                const primaryImage = saree.images[0]?.url || '/images/placeholder.jpg'
                const primaryVariant = saree.variants[0]
                const price = primaryVariant?.price || saree.basePrice
                const compareAtPrice = saree.compareAtPrice
                const categoryName = saree.category?.name || saree.sareeCategory
                
                return (
                  <article key={saree.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-200 hover:shadow-xl hover:border-accent/30 transition-all duration-500">
                  {/* Badges */}
                  <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                    {saree.isNewArrival && (
                      <span className="px-3 py-1 rounded-full bg-accent text-white text-xs font-ui font-medium">New</span>
                    )}
                    {saree.isBestseller && (
                      <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-ui font-medium">Bestseller</span>
                    )}
                  </div>

                  {/* Image */}
                  <div className="aspect-[3/4] relative overflow-hidden bg-neutral-100">
                    <Image
                      src={primaryImage}
                      alt={saree.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Quick Actions */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <button className="flex-1 px-3 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-primary text-sm font-ui font-medium hover:bg-white transition-colors" aria-label="Quick view">
                      Quick View
                    </button>
                    <button className="px-3 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-primary text-sm font-ui font-medium hover:bg-white transition-colors" aria-label="Add to wishlist">
                      <Heart className="w-5 h-5 mx-auto" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 rounded text-xs font-ui font-medium bg-accent/10 text-accent">
                        {categoryName}
                      </span>
                    </div>
                    
                    <h3 className="font-heading text-xl font-semibold text-primary mb-1 group-hover:text-accent transition-colors">
                      {saree.name}
                    </h3>
                    
                    <p className="text-sm text-neutral-500 mb-4 line-clamp-2">{saree.shortDescription}</p>
                    
                    <div className="flex items-center gap-3 mb-4">
                      <span className="font-heading text-2xl font-bold text-primary">₹{price.toLocaleString()}</span>
                      {compareAtPrice && (
                        <span className="text-lg text-neutral-400 line-through">₹{compareAtPrice.toLocaleString()}</span>
                      )}
                    </div>
                    
                    <Link 
                      href={`/sarees/${saree.slug}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-accent text-accent font-ui font-medium text-sm transition-all hover:bg-accent hover:text-white"
                    >
                      View Details
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </Link>
                  </div>
                </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 lg:py-24 bg-neutral-cream-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-primary mb-2">Shop by Occasion</h2>
              <p className="text-neutral-600 max-w-2xl mx-auto">Find the perfect saree for every moment</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
              {categories.map((category) => (
                <Link 
                  key={category.slug}
                  href={`/sarees/category/${category.slug}`}
                  className="group p-8 text-center bg-white rounded-2xl border border-neutral-200 hover:border-accent hover:shadow-xl transition-all duration-500"
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{category.icon || '👘'}</div>
                  <h3 className="font-heading text-xl font-semibold text-primary mb-1">{category.name}</h3>
                  <p className="text-sm text-neutral-500">{(category.count || 0)} saree{(category.count || 0) !== 1 ? 's' : ''}</p>
                  <div className="mt-4 h-px bg-neutral-200 group-hover:bg-accent group-hover:h-1 transition-all duration-300" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Weaver Story */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {weaver && (
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-neutral-100">
                  <Image
                    src={weaver.image || '/images/weavers/placeholder.jpg'}
                    alt={weaver.name}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-primary/90 to-transparent text-white">
                    <p className="font-ui text-sm opacity-80">Master Weaver</p>
                    <p className="font-heading text-2xl font-bold">{weaver.name}</p>
                    <p className="text-sm opacity-80">{weaver.region} • {weaver.experience}+ years</p>
                  </div>
                </div>

                <div>
                  <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-ui mb-6">Our Weavers</span>
                  
                  <h2 className="font-display text-3xl lg:text-4xl font-bold text-primary mb-6">
                    Every saree has a maker.<br />
                    <span className="text-accent">Every maker has a story.</span>
                  </h2>
                  
                  <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                    {weaver.bio} His hands have woven thousands of stories — bridal dreams, festival joys, everyday grace. 
                    When you wear a Bunaavika saree, you carry forward a legacy that spans generations.
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {weaver.specialties.map((specialty: string) => (
                      <span key={specialty} className="px-3 py-1 rounded-full bg-neutral-100 text-primary text-sm font-ui">
                        {specialty}
                      </span>
                    ))}
                  </div>

                  <Link 
                    href="/weavers" 
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-ui font-medium transition-all hover:bg-primary-light hover:shadow-gold"
                  >
                    Meet All Our Weavers
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-16 lg:py-24 bg-primary">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
              Join the Bunaavika Family
            </h2>
            <p className="text-primary-light mb-8 text-lg">
              Get early access to new collections, weaver stories, and exclusive offers. 
              No spam, just beautiful sarees in your inbox.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" action="/api/newsletter" method="POST">
              <input 
                type="email" 
                name="email" 
                placeholder="your@email.com" 
                required
                className="flex-1 px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-primary-light/50 focus:outline-none focus:border-accent focus:bg-white/20 transition-all"
                aria-label="Email address"
              />
              <button 
                type="submit" 
                className="px-8 py-4 rounded-xl bg-accent text-primary font-ui font-medium hover:bg-accent-light transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            
            <p className="mt-6 text-sm text-primary-light/70">By subscribing, you agree to our <a href="/privacy" className="underline hover:text-white">Privacy Policy</a>.</p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary-light border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Brand */}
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
                  <MessageSquare className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-primary-light/70 hover:bg-accent hover:text-primary transition-colors" aria-label="Facebook">
                  <Globe className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-primary-light/70 hover:bg-accent hover:text-primary transition-colors" aria-label="Twitter">
                  <Mail className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-primary-light/70 hover:bg-accent hover:text-primary transition-colors" aria-label="YouTube">
                  <Video className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Shop */}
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

            {/* Support */}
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

            {/* Company */}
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

            {/* Policies */}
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

          {/* Bottom Bar */}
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
