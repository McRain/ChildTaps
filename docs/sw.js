self.addEventListener('install', (event) => {
  console.log('Service Worker installing.');
});

self.addEventListener('fetch', (event) => {
  // Для оффлайн работы можно кэшировать ресурсы, но пока просто пропускаем
  event.respondWith(fetch(event.request));
});