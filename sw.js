// Service worker minimo: serve solo perché il telefono consideri il lanciatore un'app installabile.
// Non salva niente: ogni richiesta va normalmente in rete.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
