import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number | string, currency = 'INR'): string {
  const num = typeof price === 'string' ? parseFloat(price) : price
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num)
}

export function formatPriceCompact(price: number | string): string {
  const num = typeof price === 'string' ? parseFloat(price) : price
  if (num >= 10000000) {
    return `₹${(num / 10000000).toFixed(1)}Cr`
  }
  if (num >= 100000) {
    return `₹${(num / 100000).toFixed(1)}L`
  }
  if (num >= 1000) {
    return `₹${(num / 1000).toFixed(1)}K`
  }
  return `₹${num}`
}

export function calculateDiscount(originalPrice: number, salePrice: number): number {
  if (originalPrice <= salePrice) return 0
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100)
}

export function generateSKU(prefix: string, category: string, index: number): string {
  return `${prefix}-${category.toUpperCase().slice(0, 3)}-${String(index).padStart(3, '0')}`
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text
  return text.slice(0, length).trim() + '...'
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function formatDate(date: Date | string, options?: Intl.DateTimeFormatOptions): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  })
}

export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return formatDate(d)
}

export function validateIndianPhone(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '')
  return /^[6-9]\d{9}$/.test(cleaned)
}

export function formatIndianPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`
  }
  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return `+91 ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`
  }
  return phone
}

export function validatePincode(pincode: string): boolean {
  return /^[1-9][0-9]{5}$/.test(pincode)
}

export function getPincodeInfo(pincode: string): Promise<{ postOffice: string; district: string; state: string } | null> {
  if (!validatePincode(pincode)) return Promise.resolve(null)
  
  return fetch(`https://api.postalpincode.in/pincode/${pincode}`)
    .then((res) => res.json())
    .then((data) => {
      if (data[0]?.Status === 'Success' && data[0].PostOffice?.length > 0) {
        const office = data[0].PostOffice[0]
        return {
          postOffice: office.Name,
          district: office.District,
          state: office.State,
        }
      }
      return null
    })
    .catch(() => null)
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function generateOrderNumber(): string {
  const date = new Date()
  const year = date.getFullYear().toString().slice(-2)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `BUN${year}${month}${day}${random}`
}

export function getOccasionLabel(occasion: string): string {
  const labels: Record<string, string> = {
    BRIDAL: 'Bridal',
    WEDDING_GUEST: 'Wedding Guest',
    FESTIVAL: 'Festival',
    PARTY: 'Party',
    CASUAL: 'Casual',
    OFFICE: 'Office',
    PUJA: 'Puja',
    RECEPTION: 'Reception',
    SANGEET: 'Sangeet',
    MEHENDI: 'Mehendi',
  }
  return labels[occasion] || occasion
}

export function getFabricLabel(fabric: string): string {
  const labels: Record<string, string> = {
    PURE_SILK: 'Pure Silk',
    ART_SILK: 'Art Silk',
    COTTON: 'Cotton',
    COTTON_SILK: 'Cotton Silk',
    LINEN: 'Linen',
    ORGANZA: 'Organza',
    GEORGETTE: 'Georgette',
    CHIFFON: 'Chiffon',
    CREPE: 'Crepe',
    NET: 'Net',
    TISSUE: 'Tissue',
    RAW_SILK: 'Raw Silk',
    TUSSAR: 'Tussar Silk',
    BANARASI_SILK: 'Banarasi Silk',
    KANJIVARAM_SILK: 'Kanjivaram Silk',
    PATOLA_SILK: 'Patola Silk',
    CHANDERI_SILK: 'Chanderi Silk',
    MAHESHWARI_COTTON: 'Maheshwari Cotton',
    BANDHANI_COTTON: 'Bandhani Cotton',
    IKAT_COTTON: 'Ikat Cotton',
    POCHAMPALLY_SILK: 'Pochampally Silk',
    MOGA_SILK: 'Moga Silk',
    MYSORE_SILK: 'Mysore Silk',
  }
  return labels[fabric] || fabric
}

export function getWeaveLabel(weave: string): string {
  const labels: Record<string, string> = {
    HANDLOOM: 'Handloom',
    POWERLOOM: 'Powerloom',
    HAND_WOVEN: 'Hand Woven',
    MACHINE_WOVEN: 'Machine Woven',
    JACQUARD: 'Jacquard',
    BROCADE: 'Brocade',
    ZARI: 'Zari Work',
    RESHAM: 'Resham',
    GOTA_PATTI: 'Gota Patti',
    BANDHANI_TIE_DYE: 'Bandhani Tie-Dye',
    IKAT_RESIST_DYE: 'Ikat Resist Dye',
    PATOLA_DOUBLE_IKAT: 'Patola Double Ikat',
  }
  return labels[weave] || weave
}