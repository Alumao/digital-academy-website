# Digital Academy Official — static institutional website

A distinct, modern, youth-focused Academy website based on the supplied proposed website structure and design. The palette uses navy blue, white, beige, warm brown and yellow. The user supplied “Digital Academy official” as the name; the website title-cases this as **Digital Academy Official**.

## Start here

Extract the ZIP, open the folder containing `package.json`, and run these commands with Node.js 20 or later.

```bash
npm run build
npm run test
npm run dev
```

Open **http://localhost:3000**. The generated website is entirely static HTML, CSS and JavaScript. It has no npm dependencies, database, payment integration, authentication or serverless functions.

## Website pages

| Route | Content |
|---|---|
| `/` | Homepage: introduction, mission/vision section, programme highlights, community focus, imagery, updates and calls to action |
| `/about/` | Institutional background, mission, vision, objectives, core values, development approach and leadership |
| `/programmes/` | Seven proposed programme areas, with individual enquiry/registration-interest links |
| `/impact/` | Five proposed impact areas, including outreach, empowerment, strategic community participation and beneficiary stories |
| `/events/` | Upcoming events and past activity highlights |
| `/gallery/` | Six illustrative photographs with filters, image lightbox and a video section |
| `/news/` | Official announcements, achievements, programme updates and success stories |
| `/support/` | Sponsorship, donations, partnership, educational support, collaboration and volunteering enquiry options |
| `/contact/` | Editable contact details, social and WhatsApp integration, enquiry and registration-interest forms |
| `/404.html` | Friendly not-found page |

## Content management (without a CMS account)

All editable institutional data is stored in `src/content.mjs`. After editing it, run `npm run build` to update the generated HTML in `public/`.

- `name`, `shortName`, `brandMark`, `tagline`: brand identity. Replace the provisional initials/favicon with the authorised logo if available.
- `profile`: official introduction, history, mission, vision, values, objectives, leadership and organisational structure. The draft introduction/approach, objectives, proposed mission, proposed vision and proposed values are derived from the proposal and are not official statements. Replace them with approved text and set `profile.statementsApproved` to `true` only after confirmation. No actual founding date or leader was invented. Entries that lack confirmed information display honest placeholders.
- `programmes`, `impact`, `support`: programme areas, proposed community-development areas and ways to get involved.
- `events`: add upcoming and past events as authorised entries, with `status: 'upcoming'` or `status: 'past'`, ISO `date`, `title`, `type`, `description` and `location`.
- `news`: add approved entries with `title`, `category`, ISO `date`, `description` and optional `image` key.
- `stories`: add approved impact stories as `title` and `description`. Obtain permissions for any identifiable individuals, especially minors; avoid publishing their personal details.
- `profile.leadership`: add approved leadership entries with `name`, `role` and `bio`.
- `gallery`: add or replace images in `public/assets/images/`, then set each image's key, title and category. Update the image metadata in `images` with accurate width, height, alt text and filename.
- `videos`: add local authorised MP4 or WebM content under `public/assets/media/`, then set `file`, `title`, `description` and an optional local `poster`. Provide captions or transcripts for published videos.
- `contact`: set the official email, international phone, address, and WhatsApp number (international digits including country code; no plus sign or punctuation is necessary). Add social links as entries with `label` and HTTPS `url`. Links appear only when a valid destination is provided.
- `websiteUrl`: set the final HTTPS origin, for example `https://your-academy.example`. A canonical URL, social-share image URL, sitemap and robots sitemap reference are then generated.

Example entry formats (examples only; do not publish as factual events):

```js
// Replace the placeholders with actual approved information.
events: [
  { title: 'Approved event title', status: 'upcoming', date: 'YYYY-MM-DD',
    type: 'Workshop', location: 'Approved venue', description: 'Approved event description' }
],
news: [
  { title: 'Approved announcement title', category: 'Announcement',
    date: 'YYYY-MM-DD', description: 'Approved announcement copy', image: 'learning' }
],
contact: {
  email: '', phone: '', whatsapp: '', location: '',
  socials: [{label:'Official social page', url:'https://your-approved-profile.example'}]
}
```

This is file-based static content management, not a browser-based logged-in CMS. The content file is designed for a coding model or developer to update easily. Committing approved changes to GitHub triggers a new Vercel build where Git deployment is connected.

## Enquiry and registration forms

The website contains two forms, with distinct enquiry and programme-registration interest. Programme and support links preselect the corresponding interest when available.

The forms **do not send anything by default** because no authorised receiving service or privacy policy was supplied. Fields and submit buttons are disabled with a clear notice; no personal information is captured, stored or transmitted in this state.

Before activation:
1. Confirm the Academy's authorised form receiving service and privacy/safeguarding process.
2. Provision a trusted HTTPS submission endpoint for each form, supporting standard HTML POST submissions and appropriate confirmation/error pages.
3. Add the endpoints to `academy.forms.enquiryEndpoint` and `academy.forms.registrationEndpoint` in `src/content.mjs`; do not include private API keys in public code.
4. Review the form fields and provide an approved privacy notice. The default form asks only for adult contact details, interest, an optional message and consent. Registration is an expression of interest, not admission. Do not collect children's personal or sensitive information through this form.
5. Configure any provider-specific field/validation/spam protection, rate limiting and data retention in the authorised receiving system. Test successful and unsuccessful submissions before launch. Narrow the `form-action` CSP in `vercel.json` to the specific approved origins where possible.

WhatsApp, email, telephone and social link integrations activate once real contact details are supplied. Support/donation options are enquiry links only; no payments or financial transactions are collected.

## Deploy to Vercel via GitHub

1. Extract the ZIP and upload the **contents** of the `digital-academy-website` folder to your GitHub repository root.
2. Confirm that `package.json`, `vercel.json`, `src/`, `scripts/` and `public/` all exist in that root. Never upload the ZIP alone as the source.
3. Commit and push the files:

```bash
git init
git add .
git commit -m "Build Digital Academy institutional website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

For an existing repository use its existing history and remote instead of reinitialising it.

4. In Vercel import the repository as a new project.
5. The included `vercel.json` sets:

| Setting | Value |
|---|---|
| Framework Preset | Other |
| Build Command | `npm run build` |
| Output Directory | `public` |
| Root Directory | The directory containing `package.json` |
| Environment Variables | None required for default site |

6. Deploy and check the live desktop/mobile views, navigation, gallery, keyboard interactions, form configuration, custom 404 and meta information. Connect the official domain and set `websiteUrl` if desired, then redeploy.

Official Vercel documentation:
- https://vercel.com/docs/project-configuration/vercel-json
- https://vercel.com/docs/routing/custom-404-pages

## Source layout

```text
src/content.mjs            Editable content and institutional configuration
scripts/build.mjs          Builds static HTML and metadata
scripts/serve.mjs          Local preview server
scripts/test.mjs           Content, asset, links and mock DOM checks
public/
  index.html              Home
  about/index.html
  programmes/index.html
  impact/index.html
  events/index.html
  gallery/index.html
  news/index.html
  support/index.html
  contact/index.html
  404.html
  robots.txt
  assets/
    site.css
    site.js
    favicon.png
    images/               Six optimized local WebP images
    fonts/                Manrope and DM Sans, plus license files
vercel.json               Static configuration and baseline security headers
ENHANCED_BRIEF.md          Project scope, content rules and handoff criteria
```

## Verification and publication checklist

Automated build and source tests passed for all nine pages and the custom 404, 374 local resource/link/anchor references, six images, seven programme areas, five impact focus areas and six support paths. Local HTTP checks returned 200 for all pages and tested assets, and 404 for a missing page. Navigation, filtering, programme preselection and disabled-form behavior were exercised with a mock DOM. The website was not deployed and real-browser visual validation was not performed in the creation environment.

Before making the public website official:
- Confirm official name/branding and approved mission, vision, history, values and leadership.
- Replace illustrative AI-generated photographs with approved real Academy photographs if available; remove illustrative notices only when the images are actually authenticated and cleared for publication.
- Enter real contact/WhatsApp/social details; configure and test authorised forms.
- Add verified event dates, news, stories and any videos; do not invent achievements or beneficiary outcomes.
- Review consent, privacy, child safeguarding, and accessibility; test the real deployment, including mobile menu, filters and lightbox.

Fonts are locally bundled under their SIL Open Font Licenses. The six photographs are new AI-generated illustrations, not photographs of actual Academy participants or events.
