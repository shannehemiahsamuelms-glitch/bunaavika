import { prisma } from './prisma'

// Helper to convert paise to rupees
export const fromPaise = (paise: number | null | undefined): number => {
  if (paise === null || paise === undefined) return 0
  return paise / 100
}

// Helper to parse JSON strings stored in the database
export const parseJson = <T>(jsonString: string | null | undefined, fallback: T): T => {
  if (!jsonString) return fallback
  try {
    return JSON.parse(jsonString) as T
  } catch {
    return fallback
  }
}

// ===== CATEGORIES =====
export async function getCategories() {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: { displayOrder: 'asc' },
    include: {
      _count: {
        select: { sarees: true }
      }
    }
  })
  
  return categories.map(cat => ({
    ...cat,
    count: cat._count.sarees
  }))
}

export async function getCategoryBySlug(slug: string) {
  return prisma.category.findUnique({
    where: { slug },
    include: {
      sarees: {
        where: { isActive: true },
        include: {
          variants: {
            where: { isActive: true },
            orderBy: { price: 'asc' },
            take: 1
          }
        }
      }
    }
  })
}

// ===== COLLECTIONS =====
export async function getCollections() {
  return prisma.collection.findMany({
    where: { isActive: true },
    orderBy: { createdAt: 'desc' },
    include: {
      _count: {
        select: { sarees: true }
      }
    }
  })
}

export async function getFeaturedCollections() {
  return prisma.collection.findMany({
    where: { isActive: true, isFeatured: true },
    orderBy: { createdAt: 'desc' },
    include: {
      sarees: {
        where: { isActive: true },
        take: 4,
        include: {
          variants: {
            where: { isActive: true },
            orderBy: { price: 'asc' },
            take: 1
          },
          images: {
            where: { isPrimary: true },
            take: 1
          }
        }
      }
    }
  })
}

// ===== SAREES =====
export async function getFeaturedSarees(limit = 8) {
  const sarees = await prisma.saree.findMany({
    where: { 
      isActive: true,
      isFeatured: true
    },
    orderBy: { createdAt: 'desc' },
    take: limit,
    include: {
      variants: {
        where: { isActive: true },
        orderBy: { price: 'asc' },
        take: 1
      },
      images: {
        where: { isPrimary: true },
        take: 1
      },
      category: true,
      collection: true,
      weaver: true
    }
  })
  
  return sarees.map(saree => ({
    ...saree,
    basePrice: fromPaise(saree.basePrice),
    compareAtPrice: fromPaise(saree.compareAtPrice),
    costPrice: fromPaise(saree.costPrice),
    fallPicoPrice: fromPaise(saree.fallPicoPrice),
    length: Number(saree.length),
    width: Number(saree.width),
    variants: saree.variants.map(v => ({
      ...v,
      price: fromPaise(v.price)
    })),
    occasion: parseJson(saree.occasion, []),
    careInstructions: parseJson(saree.careInstructions, []),
    metaKeywords: parseJson(saree.metaKeywords, [])
  }))
}

export async function getNewArrivals(limit = 8) {
  const sarees = await prisma.saree.findMany({
    where: { 
      isActive: true,
      isNewArrival: true
    },
    orderBy: { createdAt: 'desc' },
    take: limit,
    include: {
      variants: {
        where: { isActive: true },
        orderBy: { price: 'asc' },
        take: 1
      },
      images: {
        where: { isPrimary: true },
        take: 1
      },
      category: true
    }
  })
  
  return sarees.map(saree => ({
    ...saree,
    basePrice: fromPaise(saree.basePrice),
    compareAtPrice: fromPaise(saree.compareAtPrice),
    variants: saree.variants.map(v => ({
      ...v,
      price: fromPaise(v.price)
    })),
    occasion: parseJson(saree.occasion, []),
    careInstructions: parseJson(saree.careInstructions, []),
    metaKeywords: parseJson(saree.metaKeywords, [])
  }))
}

export async function getBestsellers(limit = 8) {
  const sarees = await prisma.saree.findMany({
    where: { 
      isActive: true,
      isBestseller: true
    },
    orderBy: { createdAt: 'desc' },
    take: limit,
    include: {
      variants: {
        where: { isActive: true },
        orderBy: { price: 'asc' },
        take: 1
      },
      images: {
        where: { isPrimary: true },
        take: 1
      },
      category: true
    }
  })
  
  return sarees.map(saree => ({
    ...saree,
    basePrice: fromPaise(saree.basePrice),
    compareAtPrice: fromPaise(saree.compareAtPrice),
    variants: saree.variants.map(v => ({
      ...v,
      price: fromPaise(v.price)
    })),
    occasion: parseJson(saree.occasion, []),
    careInstructions: parseJson(saree.careInstructions, []),
    metaKeywords: parseJson(saree.metaKeywords, [])
  }))
}

export async function getSareeBySlug(slug: string) {
  const saree = await prisma.saree.findUnique({
    where: { slug },
    include: {
      variants: {
        where: { isActive: true },
        orderBy: { price: 'asc' },
        include: {
          images: {
            orderBy: { position: 'asc' }
          }
        }
      },
      images: {
        orderBy: { position: 'asc' }
      },
      category: true,
      collection: true,
      weaver: true,
      reviews: {
        where: { isApproved: true },
        include: { user: true },
        orderBy: { createdAt: 'desc' },
        take: 10
      }
    }
  })
  
  if (!saree) return null
  
  return {
    ...saree,
    basePrice: fromPaise(saree.basePrice),
    compareAtPrice: fromPaise(saree.compareAtPrice),
    costPrice: fromPaise(saree.costPrice),
    fallPicoPrice: fromPaise(saree.fallPicoPrice),
    length: Number(saree.length),
    width: Number(saree.width),
    variants: saree.variants.map(v => ({
      ...v,
      price: fromPaise(v.price)
    })),
    occasion: parseJson(saree.occasion, []),
    careInstructions: parseJson(saree.careInstructions, []),
    metaKeywords: parseJson(saree.metaKeywords, []),
    weaver: saree.weaver ? {
      ...saree.weaver,
      specialties: parseJson(saree.weaver.specialties, []),
      awards: parseJson(saree.weaver.awards, [])
    } : null
  }
}

export async function getSareesByCategory(categorySlug: string, options?: {
  page?: number
  limit?: number
  sortBy?: 'newest' | 'price-asc' | 'price-desc' | 'popular'
}) {
  const { page = 1, limit = 12, sortBy = 'newest' } = options || {}
  
  const orderBy: any = {}
  switch (sortBy) {
    case 'price-asc':
      orderBy.basePrice = 'asc'
      break
    case 'price-desc':
      orderBy.basePrice = 'desc'
      break
    case 'popular':
      orderBy.isBestseller = 'desc'
      break
    default:
      orderBy.createdAt = 'desc'
  }
  
  const [sarees, total] = await Promise.all([
    prisma.saree.findMany({
      where: { 
        isActive: true,
        category: { slug: categorySlug }
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      include: {
        variants: {
          where: { isActive: true },
          orderBy: { price: 'asc' },
          take: 1
        },
        images: {
          where: { isPrimary: true },
          take: 1
        },
        category: true
      }
    }),
    prisma.saree.count({
      where: { 
        isActive: true,
        category: { slug: categorySlug }
      }
    })
  ])
  
  return {
    sarees: sarees.map(saree => ({
      ...saree,
      basePrice: fromPaise(saree.basePrice),
      compareAtPrice: fromPaise(saree.compareAtPrice),
      variants: saree.variants.map(v => ({
        ...v,
        price: fromPaise(v.price)
      })),
      occasion: parseJson(saree.occasion, []),
      careInstructions: parseJson(saree.careInstructions, []),
      metaKeywords: parseJson(saree.metaKeywords, [])
    })),
    total,
    page,
    totalPages: Math.ceil(total / limit)
  }
}

// ===== WEAVERS =====
export async function getWeavers() {
  const weavers = await prisma.weaver.findMany({
    where: { isActive: true },
    orderBy: { name: 'asc' },
    include: {
      _count: {
        select: { sarees: true }
      }
    }
  })
  
  return weavers.map(weaver => ({
    ...weaver,
    specialties: parseJson(weaver.specialties, []),
    awards: parseJson(weaver.awards, []),
    sareeCount: weaver._count.sarees
  }))
}

export async function getFeaturedWeaver() {
  const weaver = await prisma.weaver.findFirst({
    where: { isActive: true, isVerified: true },
    orderBy: { experience: 'desc' },
    include: {
      sarees: {
        where: { isActive: true },
        take: 3,
        include: {
          variants: {
            where: { isActive: true },
            orderBy: { price: 'asc' },
            take: 1
          },
          images: {
            where: { isPrimary: true },
            take: 1
          }
        }
      }
    }
  })
  
  if (!weaver) return null
  
  return {
    ...weaver,
    specialties: parseJson(weaver.specialties, []),
    awards: parseJson(weaver.awards, []),
    sarees: weaver.sarees.map(saree => ({
      ...saree,
      basePrice: fromPaise(saree.basePrice),
      compareAtPrice: fromPaise(saree.compareAtPrice),
      variants: saree.variants.map(v => ({
        ...v,
        price: fromPaise(v.price)
      })),
      occasion: parseJson(saree.occasion, []),
      careInstructions: parseJson(saree.careInstructions, []),
      metaKeywords: parseJson(saree.metaKeywords, [])
    }))
  }
}

// ===== SETTINGS =====
export async function getSettings() {
  const settings = await prisma.setting.findMany()
  return settings.reduce((acc, setting) => {
    acc[setting.key] = setting.value
    return acc
  }, {} as Record<string, string>)
}