self.addEventListener('push', (event) => {
  const { title, body, url, count, tag } = event.data.json()
  event.waitUntil(
    Promise.all([
      self.registration.showNotification(title, { body, tag, icon: './bagit-192.png', data: { url } }),
      typeof count === 'number' && navigator.setAppBadge
        ? navigator.setAppBadge(count).catch(() => {})
        : Promise.resolve(),
    ]),
  )
})
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = new URL(event.notification.data.url)
  if (url.origin === self.location.origin && url.pathname === '/bagit/')
    event.waitUntil(self.clients.openWindow(url.href))
})
