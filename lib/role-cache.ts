// Simple in-memory cache for role data to reduce load times on navigation
interface CacheEntry<T> {
  data: T
  timestamp: number
  ttl: number
}

class RoleDataCache {
  private cache: Map<string, CacheEntry<any>> = new Map()
  private readonly DEFAULT_TTL = 5 * 60 * 1000 // 5 minutes

  set<T>(key: string, data: T, ttl?: number): void {
    const entry: CacheEntry<T> = {
      data,
      timestamp: Date.now(),
      ttl: ttl || this.DEFAULT_TTL,
    }
    this.cache.set(key, entry)
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key)
    if (!entry) return null

    // Check if cache entry has expired
    const isExpired = Date.now() - entry.timestamp > entry.ttl
    if (isExpired) {
      this.cache.delete(key)
      return null
    }

    return entry.data as T
  }

  has(key: string): boolean {
    const entry = this.cache.get(key)
    if (!entry) return false

    const isExpired = Date.now() - entry.timestamp > entry.ttl
    if (isExpired) {
      this.cache.delete(key)
      return false
    }

    return true
  }

  clear(): void {
    this.cache.clear()
  }

  delete(key: string): void {
    this.cache.delete(key)
  }

  // Preload all role data to ensure instant navigation
  preloadRoles(roles: any[]): void {
    roles.forEach((role) => {
      const slug = role.title.toLowerCase().replace(/\s+&\s+/g, "-").replace(/\s+/g, "-")
      this.set(`role_${slug}`, role, 10 * 60 * 1000) // 10 minute TTL for role data
    })
  }
}

export const roleCache = new RoleDataCache()
