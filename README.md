# PAGE Africa

Standalone website built with React, Vite, Tailwind CSS, Montserrat, and Framer Motion.

## Local development

Use Node.js 24.

```sh
nvm use
npm ci
npm run dev
```

Open the URL printed by Vite. The homepage is served at the site root.

## Production

```sh
npm run build
npm run preview
```

Publish the entire `dist/` folder to a static web host. It includes the homepage, all navigation and article routes, images, fonts, styles, and JavaScript bundles. The build also generates legacy entries for about.html, programs.html, involved.html, impact.html, and faq.html.

## Content

- `src/pages/page-africa/content.js` contains site content, team profiles, links, and donation settings.
- `src/pages/page-africa/article-content.js` contains the articles.
- `public/img/` contains the website images.

When integrating into an existing GitHub repository, review its deployment settings. Configure the build command as `npm run build` and the output directory as `dist` for hosts that build from source.
