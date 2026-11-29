// Bunaavika Prisma Seed
// Run with: pnpm db:seed

import { PrismaClient, SareeCategory, FabricType, WeaveType, Occasion, ImageType, Role } from '@prisma/client'

const prisma = new PrismaClient()

// Helper to convert arrays to JSON strings for SQLite
const toJson = (arr: any[]) => JSON.stringify(arr)
// Helper to convert rupees to paise
const toPaise = (rupees: number) => Math.round(rupees * 100)

async function main() {
  console.log('🌱 Seeding Bunaavika database...')

  // ===== CATEGORIES =====
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'bridal' },
      update: {},
      create: {
        name: 'Bridal',
        slug: 'bridal',
        description: 'Exquisite sarees for your special day',
        icon: '💍',
        displayOrder: 1,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'festival' },
      update: {},
      create: {
        name: 'Festival',
        slug: 'festival',
        description: 'Celebrate traditions in style',
        icon: '🪔',
        displayOrder: 2,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'office' },
      update: {},
      create: {
        name: 'Office Wear',
        slug: 'office',
        description: 'Elegant sarees for the workplace',
        icon: '🏢',
        displayOrder: 3,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'casual' },
      update: {},
      create: {
        name: 'Daily Wear',
        slug: 'casual',
        description: 'Comfortable sarees for everyday grace',
        icon: '☕',
        displayOrder: 4,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'gift' },
      update: {},
      create: {
        name: 'Gifting',
        slug: 'gift',
        description: 'Thoughtful sarees for loved ones',
        icon: '🎁',
        displayOrder: 5,
      },
    }),
  ])

  console.log('✅ Categories created')

  // ===== COLLECTIONS =====
  const collections = await Promise.all([
    prisma.collection.upsert({
      where: { slug: 'founding-weavers' },
      update: {},
      create: {
        name: 'Founding Weavers',
        slug: 'founding-weavers',
        description: 'Our first collection, handcrafted by master weavers',
        isFeatured: true,
        isActive: true,
      },
    }),
    prisma.collection.upsert({
      where: { slug: 'festive-2025' },
      update: {},
      create: {
        name: 'Festive 2025',
        slug: 'festive-2025',
        description: 'Celebrate the season with Bunaavika',
        isFeatured: true,
        isActive: true,
      },
    }),
  ])

  console.log('✅ Collections created')

  // ===== WEAVERS =====
  const weaver = await prisma.weaver.upsert({
    where: { slug: 'ram-prasad-banaras' },
    update: {},
    create: {
      name: 'Ram Prasad',
      slug: 'ram-prasad-banaras',
      bio: 'Third-generation weaver from Varanasi, specializing in Banarasi silk brocade. His family has been weaving for over 80 years, preserving the art of zari work.',
      image: '/images/weavers/ram-prasad.jpg',
      region: 'Varanasi, Uttar Pradesh',
      specialties: toJson(['BANARASI_SILK', 'ZARI', 'BROCADE', 'JACQUARD']),
      experience: 35,
      awards: toJson(['National Handloom Award 2019', 'Sant Kabir Award 2021']),
      isActive: true,
      isVerified: true,
    },
  })

  console.log('✅ Weaver created')

  // ===== SAREES =====
  const sarees = await Promise.all([
    // 1. Rani Bridal - Banarasi Silk
    prisma.saree.upsert({
      where: { slug: 'rani-bridal-banarasi' },
      update: {},
      create: {
        name: 'Rani Bridal Banarasi',
        slug: 'rani-bridal-banarasi',
        description: 'A masterpiece of Banarasi craftsmanship, this pure silk saree features intricate gold zari brocade work inspired by Mughal motifs. The heavy pallu tells a story of royal gardens, while the body shimmers with delicate butidar patterns. Perfect for the bride who wants to honor tradition with timeless elegance.',
        shortDescription: 'Pure Banarasi silk with gold zari brocade - bridal masterpiece',
        basePrice: toPaise(18500),
        compareAtPrice: toPaise(22000),
        costPrice: toPaise(9500),
        sku: 'BUN-BAN-RANI-001',
        barcode: '8901234567890',
        fabric: FabricType.BANARASI_SILK,
        weaveType: WeaveType.BROCADE,
        sareeCategory: SareeCategory.BANARASI,
        occasion: toJson([Occasion.BRIDAL, Occasion.WEDDING_GUEST, Occasion.RECEPTION]),
        region: 'Varanasi, Uttar Pradesh',
        weaverId: weaver.id,
        length: 6.5,
        width: 115,
        weight: 850,
        blousePiece: true,
        blouseLength: 1.0,
        hasFallPico: true,
        fallPicoPrice: toPaise(300),
        careInstructions: toJson(['Dry clean only', 'Store in muslin cloth', 'Avoid direct sunlight', 'Refold every 3 months']),
        authenticityCert: true,
        weaverStory: 'Woven by Ram Prasad, a third-generation weaver from Varanasi. This saree took 45 days to complete on a traditional handloom. The zari work uses pure gold-coated silver threads.',
        giTag: 'Banarasi Silk - GI Tag Registered',
        trackInventory: true,
        isActive: true,
        isFeatured: true,
        isNewArrival: true,
        isBestseller: true,
        lowStockThreshold: 2,
        metaTitle: 'Rani Bridal Banarasi Silk Saree | Bunaavika',
        metaDescription: 'Pure Banarasi silk bridal saree with gold zari brocade. Handwoven by master weaver Ram Prasad. Authenticity certified.',
        metaKeywords: toJson(['bridal saree', 'banarasi silk', 'gold zari', 'handloom', 'wedding saree']),
        categoryId: categories[0].id,
        collectionId: collections[0].id,
      },
    }),

    // 2. Mehendi Magic - Chanderi Silk
    prisma.saree.upsert({
      where: { slug: 'mehendi-magic-chanderi' },
      update: {},
      create: {
        name: 'Mehendi Magic Chanderi',
        slug: 'mehendi-magic-chanderi',
        description: 'Light as air and luminous as moonlight, this Chanderi silk saree captures the joy of mehendi celebrations. The subtle gold buttis dance across a mehendi green base, while the border features delicate floral vines. Comes with a matching blouse piece in complementary gold.',
        shortDescription: 'Sheer Chanderi silk in mehendi green with gold buttis',
        basePrice: toPaise(4800),
        compareAtPrice: toPaise(5800),
        costPrice: toPaise(2400),
        sku: 'BUN-CHA-MEH-002',
        barcode: '8901234567891',
        fabric: FabricType.CHANDERI_SILK,
        weaveType: WeaveType.HANDLOOM,
        sareeCategory: SareeCategory.CHANDERI,
        occasion: toJson([Occasion.FESTIVAL, Occasion.MEHENDI, Occasion.SANGEET, Occasion.PUJA]),
        region: 'Chanderi, Madhya Pradesh',
        weaverId: weaver.id,
        length: 6.3,
        width: 112,
        weight: 320,
        blousePiece: true,
        blouseLength: 0.9,
        hasFallPico: true,
        fallPicoPrice: toPaise(250),
        careInstructions: toJson(['Dry clean recommended', 'Hand wash cold separately', 'Iron on low heat', 'Store folded']),
        authenticityCert: true,
        weaverStory: 'Woven in the historic town of Chanderi, where the air itself seems to carry the rhythm of looms. This saree uses the traditional "tana-bana" technique.',
        giTag: 'Chanderi Silk - GI Tag Registered',
        trackInventory: true,
        isActive: true,
        isFeatured: true,
        isNewArrival: true,
        isBestseller: false,
        lowStockThreshold: 3,
        metaTitle: 'Mehendi Magic Chanderi Silk Saree | Bunaavika',
        metaDescription: 'Lightweight Chanderi silk saree in mehendi green with gold buttis. Perfect for festivals and mehendi ceremonies.',
        metaKeywords: toJson(['chanderi silk', 'festival saree', 'mehendi green', 'handloom', 'lightweight saree']),
        categoryId: categories[1].id,
        collectionId: collections[1].id,
      },
    }),

    // 3. Office Elegance - Maheshwari Cotton
    prisma.saree.upsert({
      where: { slug: 'office-elegance-maheshwari' },
      update: {},
      create: {
        name: 'Office Elegance Maheshwari',
        slug: 'office-elegance-maheshwari',
        description: 'Crisp, breathable, and effortlessly professional. This Maheshwari cotton-silk blend in sophisticated charcoal features a reversible border - wear it two ways. The subtle reversible design means you get two looks in one saree. Perfect for long work days and evening meetings.',
        shortDescription: 'Reversible Maheshwari cotton-silk in charcoal - two looks in one',
        basePrice: toPaise(2400),
        compareAtPrice: toPaise(2900),
        costPrice: toPaise(1200),
        sku: 'BUN-MAH-OFF-003',
        barcode: '8901234567892',
        fabric: FabricType.MAHESHWARI_COTTON,
        weaveType: WeaveType.HANDLOOM,
        sareeCategory: SareeCategory.MAHESHWARI,
        occasion: toJson([Occasion.OFFICE, Occasion.CASUAL, Occasion.PUJA]),
        region: 'Maheshwar, Madhya Pradesh',
        weaverId: weaver.id,
        length: 6.2,
        width: 110,
        weight: 280,
        blousePiece: true,
        blouseLength: 0.9,
        hasFallPico: true,
        fallPicoPrice: toPaise(200),
        careInstructions: toJson(['Machine wash gentle', 'Iron medium heat', 'Tumble dry low', 'No bleach']),
        authenticityCert: true,
        weaverStory: 'From the historic town of Maheshwar on the banks of Narmada, where Queen Ahilyabai Holkar patronized this weave centuries ago.',
        giTag: 'Maheshwari - GI Tag Registered',
        trackInventory: true,
        isActive: true,
        isFeatured: false,
        isNewArrival: true,
        isBestseller: true,
        lowStockThreshold: 5,
        metaTitle: 'Office Elegance Maheshwari Cotton Saree | Bunaavika',
        metaDescription: 'Reversible Maheshwari cotton-silk saree in charcoal. Two looks in one, perfect for office wear.',
        metaKeywords: toJson(['maheshwari cotton', 'office saree', 'reversible', 'handloom', 'daily wear saree']),
        categoryId: categories[2].id,
        collectionId: collections[0].id,
      },
    }),

    // 4. Daily Grace - Cotton Silk
    prisma.saree.upsert({
      where: { slug: 'daily-grace-cotton-silk' },
      update: {},
      create: {
        name: 'Daily Grace Cotton Silk',
        slug: 'daily-grace-cotton-silk',
        description: 'Your everyday companion - soft, durable, and beautiful. This cotton-silk blend in warm ivory features delicate temple borders inspired by South Indian architecture. Light enough for summer, warm enough for winter. The saree that feels like a gentle hug.',
        shortDescription: 'Soft cotton-silk blend in ivory with temple borders',
        basePrice: toPaise(1950),
        compareAtPrice: toPaise(2300),
        costPrice: toPaise(950),
        sku: 'BUN-COT-DAI-004',
        barcode: '8901234567893',
        fabric: FabricType.COTTON_SILK,
        weaveType: WeaveType.POWERLOOM,
        sareeCategory: SareeCategory.COTTON,
        occasion: toJson([Occasion.CASUAL, Occasion.OFFICE, Occasion.PUJA]),
        region: 'Surat, Gujarat',
        weaverId: weaver.id,
        length: 6.0,
        width: 110,
        weight: 250,
        blousePiece: true,
        blouseLength: 0.9,
        hasFallPico: true,
        fallPicoPrice: toPaise(200),
        careInstructions: toJson(['Machine wash gentle', 'Iron medium heat', 'Line dry in shade', 'No bleach']),
        authenticityCert: false,
        weaverStory: 'Woven in Surat\'s modern textile hub, where traditional designs meet contemporary production.',
        trackInventory: true,
        isActive: true,
        isFeatured: false,
        isNewArrival: false,
        isBestseller: true,
        lowStockThreshold: 10,
        metaTitle: 'Daily Grace Cotton Silk Saree | Bunaavika',
        metaDescription: 'Soft cotton-silk blend saree in ivory with temple borders. Perfect for daily wear and office.',
        metaKeywords: toJson(['cotton silk saree', 'daily wear', 'temple border', 'affordable saree', 'surat saree']),
        categoryId: categories[3].id,
        collectionId: collections[0].id,
      },
    }),

    // 5. Gift of Love - Pure Silk
    prisma.saree.upsert({
      where: { slug: 'gift-of-love-kanjivaram' },
      update: {},
      create: {
        name: 'Gift of Love Kanjivaram',
        slug: 'gift-of-love-kanjivaram',
        description: 'The ultimate expression of love - a pure Kanjivaram silk in auspicious marigold yellow with contrasting korvai borders. The body features traditional mango motifs (manga), while the pallu showcases elaborate annam (swan) patterns. Comes in a premium gift box with authenticity certificate.',
        shortDescription: 'Pure Kanjivaram silk in marigold with korvai borders - gift boxed',
        basePrice: toPaise(8500),
        compareAtPrice: toPaise(10500),
        costPrice: toPaise(4200),
        sku: 'BUN-KAN-GFT-005',
        barcode: '8901234567894',
        fabric: FabricType.KANJIVARAM_SILK,
        weaveType: WeaveType.HAND_WOVEN,
        sareeCategory: SareeCategory.KANJIVARAM,
        occasion: toJson([Occasion.GIFT, Occasion.FESTIVAL, Occasion.WEDDING_GUEST, Occasion.PUJA]),
        region: 'Kanchipuram, Tamil Nadu',
        weaverId: weaver.id,
        length: 6.5,
        width: 120,
        weight: 750,
        blousePiece: true,
        blouseLength: 1.0,
        hasFallPico: true,
        fallPicoPrice: toPaise(300),
        careInstructions: toJson(['Dry clean only', 'Store in muslin cloth', 'Avoid perfume contact', 'Refold every 3 months']),
        authenticityCert: true,
        weaverStory: 'From the temple town of Kanchipuram, where every thread is a prayer. This saree uses the ancient korvai technique where body and border are woven separately and interlocked.',
        giTag: 'Kanjivaram Silk - GI Tag Registered',
        trackInventory: true,
        isActive: true,
        isFeatured: true,
        isNewArrival: false,
        isBestseller: false,
        lowStockThreshold: 2,
        metaTitle: 'Gift of Love Kanjivaram Silk Saree | Bunaavika',
        metaDescription: 'Pure Kanjivaram silk saree in marigold yellow with korvai borders. Premium gift box with authenticity certificate.',
        metaKeywords: toJson(['kanjivaram silk', 'gift saree', 'korvai border', 'pure silk', 'premium saree']),
        categoryId: categories[4].id,
        collectionId: collections[1].id,
      },
    }),
  ])

  console.log('✅ Sarees created')

  // ===== SAREE VARIANTS =====
  const variants = await Promise.all([
    // Rani Bridal variants
    prisma.sareeVariant.upsert({
      where: { sku: 'BUN-BAN-RANI-001-RED' },
      update: {},
      create: {
        sareeId: sarees[0].id,
        color: 'Bridal Red / दुल्हन लाल',
        colorHex: '#c62828',
        colorImage: '/images/sarees/rani-bridal/red-swatch.jpg',
        sku: 'BUN-BAN-RANI-001-RED',
        barcode: '8901234567890',
        price: toPaise(18500),
        stock: 3,
        lowStockThreshold: 1,
      },
    }),
    prisma.sareeVariant.upsert({
      where: { sku: 'BUN-BAN-RANI-001-MAROON' },
      update: {},
      create: {
        sareeId: sarees[0].id,
        color: 'Royal Maroon / शाही मरून',
        colorHex: '#8b0000',
        colorImage: '/images/sarees/rani-bridal/maroon-swatch.jpg',
        sku: 'BUN-BAN-RANI-001-MAROON',
        barcode: '8901234567895',
        price: toPaise(18500),
        stock: 2,
        lowStockThreshold: 1,
      },
    }),

    // Mehendi Magic variants
    prisma.sareeVariant.upsert({
      where: { sku: 'BUN-CHA-MEH-002-GREEN' },
      update: {},
      create: {
        sareeId: sarees[1].id,
        color: 'Mehendi Green / मेहंदी हरा',
        colorHex: '#4a7c2e',
        colorImage: '/images/sarees/mehendi-magic/green-swatch.jpg',
        sku: 'BUN-CHA-MEH-002-GREEN',
        barcode: '8901234567891',
        price: toPaise(4800),
        stock: 8,
        lowStockThreshold: 3,
      },
    }),
    prisma.sareeVariant.upsert({
      where: { sku: 'BUN-CHA-MEH-002-PINK' },
      update: {},
      create: {
        sareeId: sarees[1].id,
        color: 'Rani Pink / रानी गुलाबी',
        colorHex: '#e83e8c',
        colorImage: '/images/sarees/mehendi-magic/pink-swatch.jpg',
        sku: 'BUN-CHA-MEH-002-PINK',
        barcode: '8901234567896',
        price: toPaise(4800),
        stock: 6,
        lowStockThreshold: 3,
      },
    }),

    // Office Elegance variants
    prisma.sareeVariant.upsert({
      where: { sku: 'BUN-MAH-OFF-003-CHARCOAL' },
      update: {},
      create: {
        sareeId: sarees[2].id,
        color: 'Charcoal / चारकोल',
        colorHex: '#36454f',
        colorImage: '/images/sarees/office-elegance/charcoal-swatch.jpg',
        sku: 'BUN-MAH-OFF-003-CHARCOAL',
        barcode: '8901234567892',
        price: toPaise(2400),
        stock: 12,
        lowStockThreshold: 5,
      },
    }),
    prisma.sareeVariant.upsert({
      where: { sku: 'BUN-MAH-OFF-003-NAVY' },
      update: {},
      create: {
        sareeId: sarees[2].id,
        color: 'Navy Blue / नेवी ब्लू',
        colorHex: '#1b2a4a',
        colorImage: '/images/sarees/office-elegance/navy-swatch.jpg',
        sku: 'BUN-MAH-OFF-003-NAVY',
        barcode: '8901234567897',
        price: toPaise(2400),
        stock: 10,
        lowStockThreshold: 5,
      },
    }),

    // Daily Grace variants
    prisma.sareeVariant.upsert({
      where: { sku: 'BUN-COT-DAI-004-IVORY' },
      update: {},
      create: {
        sareeId: sarees[3].id,
        color: 'Warm Ivory / गर्म आइवरी',
        colorHex: '#fdf8f3',
        colorImage: '/images/sarees/daily-grace/ivory-swatch.jpg',
        sku: 'BUN-COT-DAI-004-IVORY',
        barcode: '8901234567893',
        price: toPaise(1950),
        stock: 25,
        lowStockThreshold: 10,
      },
    }),
    prisma.sareeVariant.upsert({
      where: { sku: 'BUN-COT-DAI-004-BEIGE' },
      update: {},
      create: {
        sareeId: sarees[3].id,
        color: 'Sand Beige / रेत बेज',
        colorHex: '#d4c4a8',
        colorImage: '/images/sarees/daily-grace/beige-swatch.jpg',
        sku: 'BUN-COT-DAI-004-BEIGE',
        barcode: '8901234567898',
        price: toPaise(1950),
        stock: 20,
        lowStockThreshold: 10,
      },
    }),

    // Gift of Love variants
    prisma.sareeVariant.upsert({
      where: { sku: 'BUN-KAN-GFT-005-MARIGOLD' },
      update: {},
      create: {
        sareeId: sarees[4].id,
        color: 'Marigold Yellow / गेंदा पीला',
        colorHex: '#ff8c00',
        colorImage: '/images/sarees/gift-of-love/marigold-swatch.jpg',
        sku: 'BUN-KAN-GFT-005-MARIGOLD',
        barcode: '8901234567894',
        price: toPaise(8500),
        stock: 4,
        lowStockThreshold: 1,
      },
    }),
    prisma.sareeVariant.upsert({
      where: { sku: 'BUN-KAN-GFT-005-RED' },
      update: {},
      create: {
        sareeId: sarees[4].id,
        color: 'Auspicious Red / शुभ लाल',
        colorHex: '#c62828',
        colorImage: '/images/sarees/gift-of-love/red-swatch.jpg',
        sku: 'BUN-KAN-GFT-005-RED',
        barcode: '8901234567899',
        price: toPaise(8500),
        stock: 3,
        lowStockThreshold: 1,
      },
    }),
  ])

  console.log('✅ Saree variants created')

  // ===== SAREE IMAGES =====
  // Note: In production, these would be real Cloudinary URLs
  // For now, we'll create placeholder entries
  const imageData = [
    // Rani Bridal Red
    { sareeId: sarees[0].id, variantId: variants[0].id, url: '/images/sarees/rani-bridal/red-main.jpg', alt: 'Rani Bridal Banarasi in Bridal Red', type: ImageType.PRODUCT, position: 0, isPrimary: true },
    { sareeId: sarees[0].id, variantId: variants[0].id, url: '/images/sarees/rani-bridal/red-drape.jpg', alt: 'Rani Bridal draped', type: ImageType.DRAPE, position: 1, isPrimary: false },
    { sareeId: sarees[0].id, variantId: variants[0].id, url: '/images/sarees/rani-bridal/red-detail.jpg', alt: 'Zari detail close-up', type: ImageType.DETAIL, position: 2, isPrimary: false },
    { sareeId: sarees[0].id, variantId: variants[0].id, url: '/images/sarees/rani-bridal/red-blouse.jpg', alt: 'Blouse piece', type: ImageType.BLOUSE, position: 3, isPrimary: false },
    { sareeId: sarees[0].id, variantId: variants[0].id, url: '/images/weavers/ram-prasad.jpg', alt: 'Weaver Ram Prasad', type: ImageType.WEAVER, position: 4, isPrimary: false },

    // Mehendi Magic Green
    { sareeId: sarees[1].id, variantId: variants[2].id, url: '/images/sarees/mehendi-magic/green-main.jpg', alt: 'Mehendi Magic Chanderi in Mehendi Green', type: ImageType.PRODUCT, position: 0, isPrimary: true },
    { sareeId: sarees[1].id, variantId: variants[2].id, url: '/images/sarees/mehendi-magic/green-drape.jpg', alt: 'Mehendi Magic draped', type: ImageType.DRAPE, position: 1, isPrimary: false },

    // Office Elegance Charcoal
    { sareeId: sarees[2].id, variantId: variants[4].id, url: '/images/sarees/office-elegance/charcoal-main.jpg', alt: 'Office Elegance Maheshwari in Charcoal', type: ImageType.PRODUCT, position: 0, isPrimary: true },
    { sareeId: sarees[2].id, variantId: variants[4].id, url: '/images/sarees/office-elegance/charcoal-reversible.jpg', alt: 'Reversible border detail', type: ImageType.DETAIL, position: 1, isPrimary: false },

    // Daily Grace Ivory
    { sareeId: sarees[3].id, variantId: variants[6].id, url: '/images/sarees/daily-grace/ivory-main.jpg', alt: 'Daily Grace Cotton Silk in Warm Ivory', type: ImageType.PRODUCT, position: 0, isPrimary: true },

    // Gift of Love Marigold
    { sareeId: sarees[4].id, variantId: variants[8].id, url: '/images/sarees/gift-of-love/marigold-main.jpg', alt: 'Gift of Love Kanjivaram in Marigold', type: ImageType.PRODUCT, position: 0, isPrimary: true },
    { sareeId: sarees[4].id, variantId: variants[8].id, url: '/images/sarees/gift-of-love/marigold-gift-box.jpg', alt: 'Premium gift box', type: ImageType.LIFESTYLE, position: 1, isPrimary: false },
  ]

  for (const img of imageData) {
    await prisma.sareeImage.create({
      data: img,
    })
  }

  console.log('✅ Saree images created')

  // ===== ADMIN USER =====
  await prisma.user.upsert({
    where: { email: 'admin@bunaavika.com' },
    update: {},
    create: {
      email: 'admin@bunaavika.com',
      name: 'Bunaavika Admin',
      role: Role.ADMIN,
      emailVerified: new Date(),
      language: 'en',
    },
  })

  console.log('✅ Admin user created')

  console.log('🎉 Bunaavika database seeded successfully!')
  console.log(`
  Summary:
  - Categories: ${categories.length}
  - Collections: ${collections.length}
  - Weavers: 1
  - Sarees: ${sarees.length}
  - Variants: ${variants.length}
  - Images: ${imageData.length}
  - Admin user: 1
  `)
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })