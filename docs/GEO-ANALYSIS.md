# GEO Analysis: www.raulji.com

Audit date: 2026-12-19. Measured on the live site, fetched with AI-crawler user
agents. Pages sampled: the homepage, `/services/pvt-registration/` and
`/blog/private-limited-company-vs-llp/`, plus `robots.txt`, `/llms.txt` and a
web search for third-party brand mentions.

## 1. GEO Readiness Score: 64/100

| Criterion | Weight | Score | Weighted |
| --- | --- | --- | --- |
| Citability | 25% | 60 | 15.0 |
| Structural readability | 20% | 70 | 14.0 |
| Multi-modal content | 15% | 55 | 8.3 |
| Authority and brand signals | 20% | 40 | 8.0 |
| Technical accessibility | 20% | 95 | 19.0 |
| **Total** | | | **64** |

The site is easy for AI systems to read: fully server-rendered, open to every
AI crawler, a detailed `llms.txt`. What holds the score down is off-site: there is
almost no independent mention of "Raulji Group" anywhere on the web, and the
entity's schema links to one profile only.

## 2. Platform breakdown

| Platform | Score | Why |
| --- | --- | --- |
| Google AI Overviews | 65 | Draws from pages that already rank. On-page structure, FAQs and definitions are good; citation depends on ranking. |
| ChatGPT search | 35 | Leans on entity sources (Wikipedia, well-known directories, LinkedIn). None found for Raulji Group. |
| Perplexity | 30 | Leans on community sources (Reddit, forums). No mentions found. |
| Bing Copilot | 60 | Uses the Bing index. IndexNow is already wired (`scripts/indexnow-ping.mjs`). |

## 3. AI crawler access

`robots.txt` has one group, `User-Agent: *`, `Allow: /`, `Disallow: /api/`.
No crawler is named, so every AI crawler is allowed: GPTBot, OAI-SearchBot,
ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, CCBot, Bytespider and
cohere-ai. The homepage returned 200 to GPTBot, ClaudeBot and PerplexityBot
user agents (served by Vercel, `bom1`, cache HIT).

No change needed. Blocking training-only crawlers (CCBot, Bytespider) is
optional and a business decision, not a GEO gain.

## 4. llms.txt

Present: `/llms.txt`, 200, `text/plain`, 245 lines. It is strong: entity facts,
an explicit "not a government body" line, the two brands, each service with its
scope and fee, what is *not* offered (GST returns), coverage and the guide list.

- `/llms-full.txt` returns 404. Optional; a full-text companion helps tools
  that ingest one file rather than following links.
- Keep `llms.txt` in step with the site. It is hand-maintained, so it drifts
  whenever a service or fee changes.

## 5. Brand mention analysis

Web search on 2026-12-19 for "Raulji Group" (with and without Vadodara, and on
LinkedIn, YouTube and Reddit) found:

| Platform | Raulji Group | Notes |
| --- | --- | --- |
| Wikipedia / Wikidata | None | |
| LinkedIn | No company page found | |
| YouTube | None | |
| Reddit | None | |
| Directories | None for Raulji Group | Raulji Technologies has DesignRush and Clutch listings. |

The sister brand, Raulji Technologies, has the only third-party footprint.
For an AI assistant, "Raulji Group" is currently an entity it knows only from
raulji.com itself.

Schema `sameAs` holds only `https://rauljitechnologies.com/`. `lib/schema.ts`
records why: no LinkedIn or Google Business Profile URL has been supplied, and
guessing one would be a false identity claim.

## 6. Passage-level citability

| Page | Words in `<main>` | Paragraphs | 134–167 words | 40–133 words | Longest |
| --- | --- | --- | --- | --- | --- |
| Homepage | 1,647 | 64 | 0 | 5 | under 134 |
| `/services/pvt-registration/` | 3,464 | 108 | 0 | 13 | under 134 |
| Blog: Pvt Ltd vs LLP | 3,285 | 56 | 0 | 25 | 70 |

The writing is specific and sourced, with dated legal facts and links to MCA and
CBIC, which is what gets quoted. But it is split into short paragraphs and
bullets, so no single block answers a question completely in the 134–167 word
range the skill targets. An AI system can still stitch blocks together. The gain
is in giving the core questions a single self-contained answer.

Definitions in "X is…" form already exist ("What is a Private Limited
Company?", `definition` and `quickAnswer` fields in `lib/services.ts`). Those are
the best-placed passages on the site.

## 7. Server-side rendering

All three sampled pages return their full text in the initial HTML: 1,647,
3,464 and 3,285 words inside `<main>`, with no JavaScript needed. JSON-LD is in
the server HTML. No issue.

## 8. Top 5 highest-impact changes

1. **Create and link real profiles (client action).** A LinkedIn company page and
   a Google Business Profile for Raulji Group, then add both to `sameAs` in
   `lib/schema.ts`. This is the cheapest way to give ChatGPT and Gemini an
   entity outside raulji.com.
2. **Get Raulji Group mentioned off-site (client action).** Listings in Indian
   business directories (JustDial, IndiaMART, Sulekha) under the same name,
   address and phone as the site. A link from rauljitechnologies.com back to
   raulji.com naming "Raulji Group", if it does not already have one (not
   checked). Short YouTube explainers of the existing
   guides, which also add the video the site lacks.
3. **Self-contained answer blocks on the four structure pages.** Under "How long
   does registration take?", "What makes up the total" and "What you need to
   qualify", open with one 130–160 word paragraph that answers the question on its
   own: the figure, the condition and the source. Keep the existing detail
   below it.
4. **Question-based H2s where the content is a question.** The homepage has 0 of
   12 and the Pvt Ltd page 4 of 19. Brand H2s on the homepage should stay (master
   rule 4); service and blog H2s such as "What you need to qualify." can become
   "What do you need to register a Private Limited Company?".
5. **Visible "last reviewed" dates on service pages.** Blog posts carry
   `datePublished`/`dateModified`; the service pages carry none, though their
   legal content was verified on known dates (the `lib/gst.ts` header, for one).
   Show it, and emit `dateModified` on the WebPage node.

## 9. Schema recommendations

Already present: Organization + ProfessionalService, WebSite, Service with
Offer, FAQPage, BreadcrumbList, ItemList, Person (Chairman), Article on blog
posts.

- `sameAs`: add LinkedIn and Google Business Profile once they exist (see 8.1).
- `WebPage.dateModified` and `lastReviewed` on service and city pages.
- Blog `author` is the Organization, which is a recorded decision in
  `lib/blog/authors.ts` (no invented biographies). If a named person reviews
  the registration guides and agrees to be credited, a `reviewedBy` Person node
  would add an expert signal without inventing credentials.
- Do not add `Review` or `AggregateRating` (self-serving; see
  `components/shared/testimonials.tsx`).

## 10. Content reformatting suggestions

- **`/services/pvt-registration/`, "How long does registration take?"**
  Lead with one paragraph: 7 to 12 working days from complete documents, what
  Raulji Group controls (drafting, DSC, filing) versus what the Registrar
  controls, and the two most common causes of delay (name rejection,
  resubmission). The FAQ already holds this text in pieces.
- **"What makes up the total."** Open with one paragraph that states the
  ₹9,999 professional fee, names each separate government charge and says the
  full figure is confirmed in writing before filing.
- **Blog, Pvt Ltd vs LLP.** 25 paragraphs fall between 40 and 70 words. Add a
  "Short answer" block of about 150 words directly under the H1 that settles
  the comparison for the common case, before the detail.
- **Homepage.** Leave as is. It is a brand page (master rules 2 and 3), and the
  three-answer FAQ block already covers the questions an AI system would lift.

## Sources

- [DesignRush: Raulji Technologies](https://www.designrush.com/agency/profile/raulji-technologies)
- [Clutch: Raulji Technologies (formerly Ariya InfoTech)](https://clutch.co/profile/ariya-infotech)
- [Raulji Technologies: About](https://www.rauljitechnologies.com/about-us/)
