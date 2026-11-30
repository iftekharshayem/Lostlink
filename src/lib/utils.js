import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
export function cn(...inputs) { return twMerge(clsx(inputs)) }
export function readItems() {
  try { return JSON.parse(localStorage.getItem('lostlink-items')) || [] } catch { return [] }
}
export function saveItems(items) { localStorage.setItem('lostlink-items', JSON.stringify(items)) }
export function formatDate(value) {
  if (!value) return 'Date not specified'
  return new Date(value + (value.length === 10 ? 'T12:00:00' : '')).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}