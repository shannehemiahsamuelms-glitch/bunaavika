import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Filter, ChevronDown, ShoppingBag, Heart, Grid, List } from 'lucide-react'
import { getCategories, getCollections, getFeaturedSarees, getNewArrivals, getBestsellers } from '@/lib/data'

export const metadata: Metadata = {
  title: 'All Sarees',
  description: 'Explore our complete collection of handcrafted sarees from India\'s finest weaving traditions.',
}

export const dynamic = 'force-dynamic'

export default async function SareesPage() {
  const [categories, collections, featuredSarees, newArrivals, bestsellers] = await Promise.all([
    getCategories(),
    getCollections(),
    getFeaturedSarees(12),
    getNewArrivals(12),
    getBestsellers(12),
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
            <Link href="/" className="flex items-center gap-2" aria-label="Bunaavika Home">
              <span className="font-display text-2xl lg:text-3xl font-bold text-primary">बुनाविका</span>
              <span className="font-heading text-xs lg:text-sm font-medium text-accent tracking-widest uppercase hidden sm:block">Bunaavika</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-8 font-ui text-sm">
              <Link href="/sarees" className="text-accent font-medium">Sarees</Link>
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
        {/* Page Header */}
        <section className="py-12 lg:py-16 bg-gradient-cream border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-primary mb-4">All Sarees</h1>
            <p className="text-lg text-neutral-600 max-w-2xl">Discover handcrafted sarees from India\'s finest weaving traditions. Each piece tells a story of heritage, craftsmanship, and timeless beauty.</p>
          </div>
        </section>

        {/* Filters & Product Grid */}
        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Filters */}
              <aside className="lg:w-64 flex-shrink-0">
                <div className="sticky top-24 space-y-8">
                  {/* Categories Filter */}
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-primary mb-4 flex items-center gap-2">
                      <Filter className="w-5 h-5" />
                      Categories
                    </h3>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <Link 
                          key={category.slug}
                          href={`/sarees/category/${category.slug}`}
                          className="block px-4 py-2 rounded-lg text-primary hover:bg-accent/10 hover:text-accent transition-colors font-ui text-sm"
                        >
                          <span className="flex items-center justify-between">
                            <span>{category.icon || '👘'} {category.name}</span>
                            <span className="text-neutral-400 text-xs">({category.count || 0})</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Collections Filter */}
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-primary mb-4">Collections</h3>
                    <div className="space-y-2">
                      {collections.map((collection) => (
                        <Link 
                          key={collection.slug}
                          href={`/collections/${collection.slug}`}
                          className="block px-4 py-2 rounded-lg text-primary hover:bg-accent/10 hover:text-accent transition-colors font-ui text-sm"
                        >
                          {collection.name}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Price Range Filter */}
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-primary mb-4">Price Range</h3>
                    <div className="space-y-2">
                      {[
                        { label: 'Under ₹2,000', min: 0, max: 200000 },
                        { label: '₹2,000 - ₹5,000', min: 200000, max: 500000 },
                        { label: '₹5,000 - ₹10,000', min: 500000, max: 1000000 },
                        { label: '₹10,000 - ₹20,000', min: 1000000, max: 2000000 },
                        { label: 'Above ₹20,000', min: 2000000, max: null },
                      ].map((range) => (
                        <label key={range.label} className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="w-4 h-4 rounded border-neutral-300 text-accent focus:ring-accent" />
                          <span className="text-sm text-primary">{range.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Fabric Filter */}
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-primary mb-4">Fabric</h3>
                    <div className="space-y-2">
                      {['Banarasi Silk', 'Chanderi Silk', 'Maheshwari Cotton', 'Cotton Silk', 'Kanjivaram Silk', 'Tissue Silk', 'Organza Silk', 'Georgette', 'Crepe Silk', 'Linen Silk'].map((fabric) => (
                        <label key={fabric} className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="w-4 h-4 rounded border-neutral-300 text-accent focus:ring-accent" />
                          <span className="text-sm text-primary">{fabric}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>

              {/* Product Grid */}
              <div className="flex-1">
                {/* Sort & View Options */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-neutral-200">
                  <div className="flex items-center gap-4">
                    <label className="font-ui text-sm text-primary">Sort by:</label>
                    <select className="px-4 py-2 border border-neutral-200 rounded-lg text-primary bg-white focus:outline-none focus:ring-2 focus:ring-accent font-ui text-sm">
                      <option value="newest">Newest First</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="popular">Most Popular</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 border border-neutral-200 rounded-lg text-primary hover:bg-neutral-100 transition-colors" aria-label="Grid view">
                      <Grid className="w-5 h-5" />
                    </button>
                    <button className="p-2 border border-neutral-200 rounded-lg text-neutral-400 hover:bg-neutral-100 transition-colors" aria-label="List view">
                      <List className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Featured Sarees */}
                <div className="mb-16">
                  <h2 className="font-heading text-2xl font-semibold text-primary mb-6">Featured Sarees</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {featuredSarees.map((saree) => {
                      const primaryImage = saree.images[0]?.url || '/images/placeholder.jpg'
                      const primaryVariant = saree.variants[0]
                      const price = primaryVariant?.price || saree.basePrice
                      const compareAtPrice = saree.compareAtPrice
                      const categoryName = saree.category?.name || saree.sareeCategory
                      
                      return (
                        <article key={saree.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-200 hover:shadow-xl hover:border-accent/30 transition-all duration-500">
                          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                            {saree.isNewArrival && (
                              <span className="px-3 py-1 rounded-full bg-accent text-white text-xs font-ui font-medium">New</span>
                            )}
                            {saree.isBestseller && (
                              <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-ui font-medium">Bestseller</span>
                            )}
                          </div>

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

                          <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                            <button className="flex-1 px-3 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-primary text-sm font-ui font-medium hover:bg-white transition-colors" aria-label="Quick view">
                              Quick View
                            </button>
                            <button className="px-3 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-primary text-sm font-ui font-medium hover:bg-white transition-colors" aria-label="Add to wishlist">
                              <Heart className="w-5 h-5 mx-auto" />
                            </button>
                          </div>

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

                {/* New Arrivals */}
                {newArrivals.length > 0 && (
                  <div className="mb-16">
                    <h2 className="font-heading text-2xl font-semibold text-primary mb-6">New Arrivals</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {newArrivals.map((saree) => {
                        const primaryImage = saree.images[0]?.url || '/images/placeholder.jpg'
                        const primaryVariant = saree.variants[0]
                        const price = primaryVariant?.price || saree.basePrice
                        const compareAtPrice = saree.compareAtPrice
                        const categoryName = saree.category?.name || saree.sareeCategory
                        
                        return (
                          <article key={saree.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-200 hover:shadow-xl hover:border-accent/30 transition-all duration-500">
                            <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                              {saree.isNewArrival && (
                                <span className="px-3 py-1 rounded-full bg-accent text-white text-xs font-ui font-medium">New</span>
                              )}
                              {saree.isBestseller && (
                                <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-ui font-medium">Bestseller</span>
                              )}
                            </div>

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

                            <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                              <button className="flex-1 px-3 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-primary text-sm font-ui font-medium hover:bg-white transition-colors" aria-label="Quick view">
                                Quick View
                              </button>
                              <button className="px-3 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-primary text-sm font-ui font-medium hover:bg-white transition-colors" aria-label="Add to wishlist">
                                <Heart className="w-5 h-5 mx-auto" />
                              </button>
                            </div>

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
                )}

                {/* Bestsellers */}
                {bestsellers.length > 0 && (
                  <div>
                    <h2 className="font-heading text-2xl font-semibold text-primary mb-6">Bestsellers</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {bestsellers.map((saree) => {
                        const primaryImage = saree.images[0]?.url || '/images/placeholder.jpg'
                        const primaryVariant = saree.variants[0]
                        const price = primaryVariant?.price || saree.basePrice
                        const compareAtPrice = saree.compareAtPrice
                        const categoryName = saree.category?.name || saree.sareeCategory
                        
                        return (
                          <article key={saree.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-200 hover:shadow-xl hover:border-accent/30 transition-all duration-500">
                            <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                              {saree.isNewArrival && (
                                <span className="px-3 py-1 rounded-full bg-accent text-white text-xs font-ui font-medium">New</span>
                              )}
                              {saree.isBestseller && (
                                <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-ui font-medium">Bestseller</span>
                              )}
                            </div>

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

                            <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                              <button className="flex-1 px-3 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-primary text-sm font-ui font-medium hover:bg-white transition-colors" aria-label="Quick view">
                                Quick View
                              </button>
                              <button className="px-3 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-primary text-sm font-ui font-medium hover:bg-white transition-colors" aria-label="Add to wishlist">
                                <Heart className="w-5 h-5 mx-auto" />
                              </button>
                            </div>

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
                )}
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
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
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