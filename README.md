# i-otech Frontend (scaffold)

This repo is a starter scaffold for the i-otech frontend using Next.js, Tailwind CSS, Redux Toolkit, Formik, and next-intl.

Getting started

1. Install dependencies

```powershell
cd e:/i-otech
npm install
```

2. Run dev server

```powershell
npm run dev
```

Strapi setup (recommended)

- Create Strapi project separately (https://strapi.io). Create collections: Services, Pages, Team, Clients, Blog, Subscribers.
- Make `Subscribers.email` unique in the Strapi model or rely on the example API proxy at `/api/subscribers` which checks for duplicates.
- Set `STRAPI_URL` env var when running frontend to point at your Strapi instance.

What was added

- Basic Next.js pages and components: HeaderNavigation, HeroSlider, TeamGrid, ClientsCarousel, FooterSubscription
- Redux store with `language` and `search` slices
- Tailwind config and global styles
- Example API route to proxy subscriber submissions to Strapi with duplicate check

Next steps

- Wire real Strapi endpoints in `getStaticProps` and components
- Add i18n translation files and integrate `next-intl` fully
- Implement responsive mobile menu and improved accessibility
