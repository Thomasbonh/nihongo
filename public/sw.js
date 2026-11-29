/**
 * Service worker minimal, écrit à la main plutôt que généré :
 * l'app est un seul HTML + deux assets, un outil de build serait disproportionné.
 *
 * Stratégie :
 *  - navigation / HTML : réseau d'abord (pour récupérer une mise à jour), cache en secours
 *  - assets hachés par Vite : cache d'abord (leur nom change à chaque build, donc jamais périmés)
 */
/**
 * À incrémenter dès que la stratégie de cache change : `activate` purge alors
 * tous les caches portant un autre nom.
 */
const CACHE = 'nihongo-v2'

self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // Purge les caches d'anciennes versions.
      const keys = await caches.keys()
      await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      await self.clients.claim()
    })(),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return

  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return

  const isDocument = req.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('.html')

  if (isDocument) {
    event.respondWith(
      (async () => {
        try {
          const res = await fetch(req)
          const cache = await caches.open(CACHE)
          cache.put(req, res.clone())
          return res
        } catch {
          // Hors ligne : on ressert la dernière version connue.
          const cached = await caches.match(req)
          return cached ?? (await caches.match('/')) ?? Response.error()
        }
      })(),
    )
    return
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(req)
      if (cached) return cached
      try {
        const res = await fetch(req)
        // Ne met en cache que les réponses complètes et valides.
        if (res.ok && res.status === 200) {
          const cache = await caches.open(CACHE)
          cache.put(req, res.clone())
        }
        return res
      } catch {
        return Response.error()
      }
    })(),
  )
})
