# JPG Organization Website

A responsive, static website for JPG, built with semantic HTML, CSS, and vanilla JavaScript. No backend, database, login, payment, or paid service is required.

## Pages

- Home: organization introduction, featured activities, notices, highlights, and calls to action.
- About: sample history placeholder, mission, vision, goals, objectives, and values.
- Officers: editable placeholder profiles and an illustrative organization structure.
- Activities: searchable activity directory, category and status filters, detail dialog, and keyboard-friendly gallery.
- News & Updates: searchable announcements, category filter, read-more dialog, and gallery.

## Local preview

Open `index.html` directly, or serve the folder with any static HTTP server. For example, `npx serve .`.

## Quality checks

Install the pinned development tools with `npm install`, then run:

```sh
npm run validate:html
npm run check:format
npm run check:js
```

## Editable content

The organization name JPG is temporary. Replace sample copy and bracketed values such as [ORGANIZATION HISTORY], [OFFICER NAME], and [OFFICIAL EMAIL] only with verified information. Officer profiles, dates, activity status, and announcements are examples and are not claims of actual events or leadership. Replace local SVG illustrations with approved organization photography as it becomes available.

## Deployment

This project is static and can be deployed to Vercel with the project root as the site root. No build command or output directory is needed. It is also ready to be committed to GitHub; configure the requested branches and CI workflow in the repository settings.
