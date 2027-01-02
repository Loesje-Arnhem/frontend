/* global runtimePrefix, currentCaches */
// Included in the generated worker. Only remove metadata belonging to retired caches.
const clearExpirationHistory = retired => new Promise((resolve, reject) => {
  const open = indexedDB.open('workbox-expiration')
  // Do not create an empty database before Workbox has initialized its schema.
  open.onupgradeneeded = () => open.transaction.abort()
  open.onerror = () => open.error.name === 'AbortError' ? resolve() : reject(open.error)
  open.onsuccess = () => {
    const db = open.result
    if (!db.objectStoreNames.contains('cache-entries')) {
      db.close()
      resolve()
      return
    }
    const tx = db.transaction('cache-entries', 'readwrite')
    tx.oncomplete = () => resolve()
    tx.onabort = () => reject(tx.error)
    const entries = tx.objectStore('cache-entries').openCursor()
    entries.onsuccess = () => {
      const cursor = entries.result
      if (!cursor) return
      if (retired(cursor.value.cacheName)) cursor.delete()
      cursor.continue()
    }
    db.close()
  }
})

const cleanupRuntimeCaches = async () => {
  const legacy = ['images', 'document', 'api', 'json', 'i18n']
  const retired = name => legacy.includes(name) || (name.startsWith(runtimePrefix) && !currentCaches.includes(name))
  const names = await caches.keys()
  await Promise.all(names.filter(retired).map(name => caches.delete(name)))
  await clearExpirationHistory(retired)
}

self.addEventListener('activate', (event) => {
  event.waitUntil(cleanupRuntimeCaches())
})
