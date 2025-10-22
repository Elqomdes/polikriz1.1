import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(value: number, decimals: number = 2): string {
  return new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

export function formatPercentage(value: number, decimals: number = 1): string {
  return `${formatNumber(value, decimals)}%`
}

export function formatCurrency(value: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: currency,
  }).format(value)
}

export function generatePermalink(params: Record<string, any>): string {
  const url = new URL(window.location.origin + window.location.pathname)
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      url.searchParams.set(key, String(value))
    }
  })
  return url.toString()
}

export function parsePermalink(): Record<string, any> {
  const params = new URLSearchParams(window.location.search)
  const result: Record<string, any> = {}
  params.forEach((value, key) => {
    result[key] = value
  })
  return result
}

