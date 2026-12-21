// What the shared tests (general / browser) need to know about this site.

export const site = {
  origin: 'https://greetbox.app',
  // The github.io project-pages path, which the same build must also work under.
  subPath: '/greetbox-dot-app/',
  pages: [
    { path: '/', lang: 'en', indexable: true, minText: 500, jsonLd: false },
    { path: '/privacy/', lang: 'en', indexable: true, minText: 500, minDescription: 20, jsonLd: false },
    { path: '/terms/', lang: 'en', indexable: true, minText: 500, minDescription: 20, jsonLd: false },
  ],
  notFoundPage: true,
}
