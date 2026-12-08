/* 作品集 Service Worker
 * 策略：页面导航 network-first（发版后能立刻拿到新 HTML），
 *       构建产物 /assets/ 与图标 cache-first（文件名带 hash，可长期缓存），
 *       接口请求不缓存，避免留言列表出现旧数据。
 */
const CACHE_NAME = 'rye-portfolio-v2'
const PRECACHE_URLS = ['./', './manifest.json', './icons/icon-192.png']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).catch(() => {})
  )
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  )
})

function isCacheableAsset(url) {
  return url.pathname.includes('/assets/') || url.pathname.includes('/icons/')
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)

  // 只处理同源请求；接口（/api/）交给浏览器直连，绝不落缓存
  if (url.origin !== self.location.origin) return
  if (url.pathname.includes('/api/')) return

  // 页面导航：network-first，断网时才用缓存兜底
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const clone = response.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone)).catch(() => {})
          return response
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('./')))
    )
    return
  }

  // 静态资源：cache-first
  if (isCacheableAsset(url)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached
        return fetch(request).then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone()
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone)).catch(() => {})
          }
          return response
        })
      })
    )
  }
})