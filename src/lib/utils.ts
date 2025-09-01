import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Utility functions for MEV Platform
export function formatAddress(address: string, startLength = 6, endLength = 4): string {
  if (!address || address.length < startLength + endLength) return address
  return `${address.slice(0, startLength)}...${address.slice(-endLength)}`
}

export function formatEthValue(wei: string | bigint, decimals = 4): string {
  try {
    const ethValue = typeof wei === 'string' ? BigInt(wei) : wei
    const eth = Number(ethValue) / 1e18
    return eth.toFixed(decimals)
  } catch {
    return '0.0000'
  }
}

export function formatTokenAmount(amount: string | number, decimals = 2): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  if (num >= 1e9) return `${(num / 1e9).toFixed(decimals)}B`
  if (num >= 1e6) return `${(num / 1e6).toFixed(decimals)}M`
  if (num >= 1e3) return `${(num / 1e3).toFixed(decimals)}K`
  return num.toFixed(decimals)
}

export function formatPercentage(value: number, decimals = 2): string {
  return `${value.toFixed(decimals)}%`
}

export function formatTimeRemaining(timestamp: number): string {
  const now = Date.now()
  const diff = timestamp - now
  
  if (diff <= 0) return 'Expirado'
  
  const minutes = Math.floor(diff / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)
  
  if (minutes > 0) {
    return `${minutes}m ${seconds}s`
  }
  return `${seconds}s`
}

export function isValidEthereumAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address)
}

export function isValidTransactionHash(hash: string): boolean {
  return /^0x[a-fA-F0-9]{64}$/.test(hash)
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength)}...`
}

export function getStatusColor(status: string): string {
  const statusColors: Record<string, string> = {
    'COMMITMENT_PHASE': 'text-mev-warning',
    'REVEAL_PHASE': 'text-mev-accent',
    'EXECUTION_PHASE': 'text-mev-primary',
    'COMPLETED': 'text-mev-success',
    'CANCELLED': 'text-mev-danger',
    'pending': 'text-mev-warning',
    'confirmed': 'text-mev-success',
    'failed': 'text-mev-danger',
  }
  return statusColors[status] || 'text-muted-foreground'
}

export function getStatusBadgeVariant(status: string): "default" | "secondary" | "destructive" | "outline" {
  const statusVariants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    'COMMITMENT_PHASE': 'outline',
    'REVEAL_PHASE': 'secondary',
    'EXECUTION_PHASE': 'default',
    'COMPLETED': 'default',
    'CANCELLED': 'destructive',
    'pending': 'outline',
    'confirmed': 'default',
    'failed': 'destructive',
  }
  return statusVariants[status] || 'outline'
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}




