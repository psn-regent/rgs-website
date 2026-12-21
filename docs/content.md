# Editing content and search results

For a change request, give the page URL, content type and replacement copy. For example, “On /services/admissions-support, replace the H1 with ‘Admissions processing for UK colleges’. Keep the search title unchanged.”

| Page | File | Fields |
| --- | --- | --- |
| Homepage | src/content/site.ts | home.title and home.description for search, slides[0].h1 for the opening heading, label for the short line above, description for body text, action and href for the button |
| Client journey, service finder and career examples | src/content/scenarios.ts | journey for the stages, situations for the finder recommendations, teams for role examples |
| Homepage sections | src/app/page.tsx and src/components/chapters.tsx | Questions, UK partnership steps and featured guides. The first three articles in articles.ts are featured. |
| Service page layout and examples | src/content/services.ts and src/app/services/[slug] | layout selects the opening, scope and story treatments in chapters.tsx. The sample activities and their copy live in demos.tsx. The image field is independent of layout. |
| About | src/app/about/page.tsx and src/app/about/disciplines.tsx | Company sections and interactive team profiles. Each profile links to two service slugs. |
| Contact | src/app/contact/page.tsx and src/app/contact/draft.tsx | Contact details come from site.ts. The form prepares a draft on the device. Use the office address for the map link. |
| Example projects and brief builder | src/content/pilots.ts | title, trial, review, priorities, guide. Use the existing service slug as the key. The order of the priorities determines the option numbers in contact links. |
| Mega menu | src/components/header.tsx | categories maps each service slug to an icon and short caption |
| Homepage service bands | src/content/services.ts | name for the H3 and navigation, summary for one short paragraph |
| Service directory | src/content/services.ts | name for the H2, overview for the fuller description, scope for the capability list |
| Service detail | src/content/services.ts | slug, title, description, h1, intro, example, scope, handover, faq and related |
| Other public pages | src/content/site.ts and src/app/<page>/page.tsx | pages contains title, h1 and description. Longer sections and their H2s are in the route file. |
| Built-in guides | src/content/articles.ts | title, category, description, image, body |
| Studio articles | /studio | Approved staff accounts can save drafts, publish, edit and withdraw posts. |
| Address, domain and phone | src/content/site.ts | site object |
| Search and sharing | src/lib/seo.tsx and src/app/layout.tsx | metadata, canonical URLs, Open Graph, social cards and structured data |
| Navigation to new URLs | next.config.ts | redirects for previous main landing pages |

The detail pages use the first part of each example as an H2. The scope pairs are H3s and supporting paragraphs. Service descriptions for search are independent of the words shown in the hero. Guide images with the story- prefix use a photo layout. For built-in guides, prefix a heading paragraph with ## and a space. In Studio use the H2 toolbar button. Both populate the contents automatically. Studio also supports separate search titles and meta descriptions, with the visible headline and summary as defaults. The article layout lives in src/components/story.tsx. Keep URLs stable. If a slug changes, add an old-to-new redirect, update related links and test the sitemap.

The current /sitemap.xml includes public routes and published articles. Staff screens and unpublished items stay out. Keep the first homepage slide as the primary search landing message. Public job summaries are listed together on /careers. JobPosting structured data is deliberately omitted while there are no individual vacancy URLs.

## Header colours

Use a light background for the top section of internal pages. The homepage opens dark. The sticky header follows the full-width bands marked with the hero, night and enquire classes, including the site footer. Keep the night class on a full-width section and give inset panels their own local styles.

## Before switching the domain

1. Confirm the address, telephone, email and enquiry routing against company records. The first draft uses the [current contact page](https://www.rgsin.com/contact/contact-us).
2. Have service leads check the scope, terminology and UK-facing examples. Treat the stories as illustrations. Add named work only when publication rights are clear.
3. Compare the legacy URL inventory, including indexed blog and career detail pages, with the new sitemap. Map priority links to relevant destinations and decide which old posts should be kept.
4. Verify the final host, redirects, social image previews and the privacy disclosures for the actual deployment. If adding analytics or a contact backend, revisit privacy information and access controls.
5. Confirm the accessibility assessment and perform a final review with actual editors and readers.
