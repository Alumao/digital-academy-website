# Enhanced institutional website brief

## Goal
Create a polished, welcoming public website for Digital Academy Official, oriented toward families, children and young people, community organisations, potential sponsors and institutional partners. Present the Academy's purpose and approved activities while making programme discovery and contact straightforward. The supplied proposal is the source of scope, rather than evidence of completed events or measured outcomes.

## Experience and design
- Distinct contemporary education/nonprofit visual identity: navy, white, beige, natural brown and optimistic yellow.
- Confident Manrope headings, readable DM Sans body copy, editorial photography, balanced whitespace, consistent cards and clear calls to action.
- Responsive, accessible navigation across nine distinct pages. The homepage should prioritise a welcome message, programme discovery, the Academy's purpose, community focus, and relevant parent/partner/sponsor actions.
- Photo-rich programme presentation, filterable gallery and image enlargement. All photos bundled locally and identified as illustrations until replaced by approved Academy photos. 
- Real contact/social/WhatsApp links only when official details are supplied; no invented data or broken dummy URLs.
- Editable content collections for future events, news, success stories, videos, core values and leadership. Until verified content is available, present honest empty states rather than invented institutional history or impact numbers.

## Functional scope
Home; About Us; Our Programmes; Community Impact; Events and Activities; Media and Gallery; News and Updates; Partnerships and Support; Contact Us. Include registration-interest and enquiry forms with configured HTTPS submission endpoints, but do not accept or transmit input before a receiving service is approved. Donation and sponsorship are enquiries, not payment collection. 

## Engineering and deployment
- Dependency-free static generator using Node.js 20+, pre-generated HTML, locally served styles, fonts, scripts and images.
- Vercel Other preset, public output, explicit build script; no backend, database, authentication or environment variables for base deployment.
- Meta descriptions, titles, social metadata, sitemap generation once the official domain is confirmed, custom 404.
- Semantic page structure, single primary heading, alt descriptions, responsive layout, focus styles, reduced motion preferences, client navigation and gallery interactions with fallback links.
- Baseline security headers, safe external HTTPS link and endpoint validation, no unapproved data collection or secrets in static files.

## Acceptance and publication
Build and automated static checks must pass before handoff. Confirm all nine routes and the supplied programme, impact and support categories; verify image files and internal anchors. Verify real-browser responsiveness, the real Vercel deployment, approved content and actual receiving services before publication. Treat any unconfirmed Academy facts, institutional media or data-handling arrangements as pending owner approval.
