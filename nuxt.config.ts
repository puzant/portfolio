// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/content'],
  css: ['~/assets/styles/styles.scss'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Puzant Bakjejian | Tech Consultant & Full Stack Engineer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width,initial-scale=1.0' },
        { 'http-equiv': 'X-UA-Compatible', content: 'IE=edge' },
        { name: 'description', content: 'Puzant Bakjejian is a tech consultant and full stack engineer helping teams modernize systems, strengthen architecture, and ship software faster. Explore case studies, writing, and consulting services.' },
        { name: 'keywords', content: 'Puzant Bakjejian, Tech Consultant, Full Stack Engineer, Software Architecture Consulting, Fractional CTO, Legacy Modernization, Technical Due Diligence, Web Developer, JavaScript, React, Vue, Node.js' },
        { name: 'author', content: 'Puzant Bakjejian' },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: 'Puzant Bakjejian | Tech Consultant & Full Stack Engineer' },
        { property: 'og:description', content: 'Tech consultant and full stack engineer helping teams modernize systems, strengthen architecture, and ship software faster.' },
        { property: 'og:image', content: 'https://puzant.netlify.app/portfolio-screenshot-2.png' },
        { property: 'og:url', content: 'https://puzant.netlify.app/' },
        { property: 'og:type', content: 'website' },
        { name: 'google-site-verification', content: 'fZ3Ten_pN8wgf4QIyI9Fs61-INFP6d8Y5ki_pN3eJR8' } 
      ],
      link: [
        { rel: 'canonical', href: 'https://puzant.netlify.app/' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Puzant Bakjejian',
            url: 'https://puzant.netlify.app/',
            jobTitle: 'Tech Consultant & Full Stack Engineer',
            description: 'Tech consultant and full stack engineer helping teams modernize systems, strengthen architecture, and ship software faster.',
            sameAs: [
              'https://www.linkedin.com/in/puzant-b-006426108/',
              'https://github.com/puzant',
              'https://x.com/puzantBakjejian',
              'https://www.instagram.com/puzantbakjejian/'
            ]
          })
        }
      ]
    }
  },
  runtimeConfig: {
    mediumIntegrationToken: '',
    myEmailAddressPassword: '',

    public: {
      apiUrl: '',
      myEmailAddress: '',
      emailjsServiceId: '',
      emailjsTemplateId: '',
      emailjsPublicId: ''
    }
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          silenceDeprecations: ['import', 'global-builtin']
        }
      }
    }
  }
})
