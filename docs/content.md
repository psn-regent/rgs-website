# Editing content and search results

See the [developer handbook](handbook.md#04-edit-the-right-content) for tested examples, editing instructions and release checks. Include the URL, field and approved wording in a change request.

| Page | File | Fields |
| --- | --- | --- |
| Homepage | src/content/site.ts | home.title and home.description for search, slides[0].h1 for the opening heading, label for the short line above, description for body text, action and href for the button |
| Client journey, service finder and career examples | src/content/scenarios.ts | journey for the stages, situations for the finder recommendations, teams for role examples |
| Homepage sections | src/app/page.tsx and src/components/chapters.tsx | Questions, time-zone examples and featured reading. The first three cards use EmpSure entries in feed order followed by built-in guides. |
| Service page layout and examples | src/content/services.ts and src/app/services/[slug] | layout selects the opening, scope and story treatments in chapters.tsx. The sample activities and their copy live in demos.tsx. The image field is independent of layout. |
| About | src/app/about/page.tsx and src/app/about/disciplines.tsx | Company sections and interactive team profiles. Each profile links to two service slugs. |
| Contact | src/app/contact/page.tsx and src/app/contact/draft.tsx | Contact details come from site.ts. Edit starter templates and topics in src/content/enquiries.ts. See [Brevo setup](contact.md) for delivery. Use the office address for the map link. |
| Example projects and brief builder | src/content/pilots.ts | title, trial, review, priorities, guide. Use the existing service slug as the key. The order of the priorities determines the option numbers in contact links. |
| Mega menu | src/components/header.tsx and src/components/service-menu.ts | groups sets order, categories supplies an icon and short caption per slug |
| Homepage service bands | src/content/services.ts | name for the H3 and navigation, summary for one short paragraph |
| Homepage statement after the services | src/content/site.ts | In home.serviceStatement, heading is the H2, body starts the paragraph and emphasis finishes it in teal italics. The scroll timing adapts to the word count. |
| Service directory | src/content/services.ts | name for the H2, overview for the fuller description, scope for the capability list |
| Service detail | src/content/services.ts | slug, title, description, h1, intro, example, scope, handover, faq and related |
| Other public pages | src/content/site.ts and src/app/<page>/page.tsx | pages contains title, h1 and description. Longer sections and their H2s are in the route file. |
| Built-in guides | src/content/articles.ts | title, category, description, image, body |
| Address, domain and phone | src/content/site.ts | site object |
| Search and sharing | src/lib/seo.tsx and src/app/layout.tsx | metadata, canonical URLs, Open Graph, social cards and structured data |
| Navigation to new URLs | next.config.ts | redirects for previous main landing pages |

The detail pages use the first part of each example as an H2. The scope pairs are H3s and supporting paragraphs. Service descriptions for search are independent of the words shown in the hero. Guide images with the story- prefix use a photo layout. In article source, prefix a heading paragraph with ## and a space to include it in the contents. The public guide layout lives in src/components/story.tsx. Keep URLs stable. If a slug changes, add an old-to-new redirect, update related links and test the sitemap.

The current /sitemap.xml includes public routes, built-in guides and current portal articles. Keep the first homepage slide as the primary search landing message. Public job summaries are listed together on /careers. JobPosting structured data is deliberately omitted while there are no individual vacancy URLs.

## Header colours

Use a light background for the top section of internal pages. The homepage opens dark. The sticky header follows the full-width bands marked with the hero, night and enquire classes, including the site footer. Keep the night class on a full-width section and give inset panels their own local styles.

## Before switching the domain

1. Confirm the address, telephone, email and enquiry routing against company records. Follow the [host and domain checklist](handbook.md#16-recover-services-and-maintain-the-host) before changing the public contact origin.
2. Have service leads check the scope, terminology and UK-facing examples. Treat the stories as illustrations. Add named work only when publication rights are clear.
3. Compare the legacy URL inventory, including indexed blog and career detail pages, with the new sitemap. Map priority links to relevant destinations and decide which old posts should be kept.
4. Verify the final host, redirects, social image previews and the privacy disclosures for the actual deployment. If changing analytics or enquiry handling, revisit privacy information and access controls.
5. Confirm the accessibility assessment and perform a final review with actual editors and readers.
