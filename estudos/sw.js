// endereço antigo do app Estudos: este sw apaga a cópia guardada e se desliga (o app mudou para /trilha-lex/)
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("estudos-mamore-")).map(k => caches.delete(k)))).then(() => self.registration.unregister())));
