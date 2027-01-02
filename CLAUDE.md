# Raulji Group — Master Website Development & SEO Rules

**Permanent master instruction for the raulji.com project.** Supplied by the client.
Every change to this codebase is judged against this document. Where an earlier
build decision conflicts with a rule here, this document wins.

- **Website:** https://www.raulji.com/
- **Brand:** Raulji Group
- **Primary positioning:** A professional, consulting-focused business group.
- **Brand tagline:** Leadership Built on Relationships. Trust Built for the Long Term.
- **Brand philosophy:** We Don't Just Build Businesses. We Build Futures.
- **Phone:** +91 8511187689
- **Email:** admin@raulji.com

---

## 1. Most important brand rule

Raulji.com must look and feel like a REAL, ESTABLISHED, PROFESSIONAL BUSINESS GROUP.
It must NOT look AI-generated.

Do not use: generic AI-generated corporate people · unrealistic AI office scenes ·
fake-looking executives · artificial 3D business people · excessive glassmorphism ·
generic AI illustrations · overly futuristic graphics · stock-photo-heavy layouts ·
generic SaaS templates · fake corporate statistics · excessive gradients ·
excessive animations.

The website should feel: human, premium, corporate, trustworthy, mature, practical,
professional, clean, business-focused.

Use real brand assets, real company information, real team information and real
business context wherever available.

## 2. Homepage purpose

The homepage is the RAULJI GROUP CORPORATE BRAND PAGE. Do NOT make it primarily a
company-registration landing page.

Priority order: 1. Raulji Group identity · 2. Consulting positioning ·
3. Business solutions · 4. Group/company ecosystem · 5. Trust · 6. Who we help ·
7. High-level services · 8. Conversion to consultation/contact.

Detailed SEO and conversion work happens on individual SERVICE PILLAR PAGES. The
homepage introduces services; it does not contain every detail of every service.

## 3. Homepage must not be overloaded

Not on the homepage: long service descriptions · full pricing tables · every
registration package · every city · every FAQ · every service keyword · large SEO
paragraphs · huge service lists.

Keep it clean and corporate. Move users onward with: "Explore Service",
"Learn More", "Talk to an Expert", "Explore Our Group".

## 4. Homepage hero

- **Eyebrow:** RAULJI GROUP
- **H1:** Business Consulting & Registration Services for Entrepreneurs in India
  — **changed 2026-10-18, see the note below.**
- **Brand line under the H1:** We Don't Just Build Businesses. We Build Futures.
- **Supporting copy:** positions Raulji Group as a consulting-focused business group
  helping entrepreneurs and businesses make informed decisions, solve business
  challenges and move forward with clarity.
- **Primary CTA:** Talk to an Expert
- **Secondary CTA:** Explore Our Services
- **Phone:** +91 8511187689
- **Brand statement:** Leadership Built on Relationships. Trust Built for the Long Term.

The hero must not look like a registration advertisement.

**Changed 2026-10-18, by client instruction.** The H1 was
"We Don't Just Build Businesses. We Build Futures." under this rule, and the
2026-10-16 resolution in rule 5 had already declined once to replace it with a
keyword-carrying headline. The client was shown that conflict, asked for the
change anyway, and that instruction is recorded here rather than left to
contradict the code.

The tagline was **not** removed. It sits directly beneath the H1 as the brand
statement, in its own styling, which is what both the client's brief and this
rule require of it. `SITE.taglineParts` is still its single source.

This changes only the homepage hero. The tagline remains the brand's line
everywhere else it appears, and rule 2's "do not look like a registration
advertisement" still governs the section: the H1 names consulting first, and
the hero still leads with the group, not with a package.

## 5. Homepage meta

- **Title:** Business Consulting & Registration in India | Raulji Group
  — **changed 2026-10-18, see the note below.**
- **Description:** Raulji Group helps entrepreneurs and businesses with business
  consulting, business structuring, registration and related services across
  Gujarat and India. — **shortened 2026-10-18, see the note below.**

Not Gujarat-only. Not registration-only.

**Changed 2026-10-18, by client instruction.** This rule previously fixed the
title as "Raulji Group | Business Consulting & Solutions" and the description
as a 187-character sentence, and the 2026-10-16 resolution below had already
declined a registration-led, geography-qualified title once. The client was
shown that conflict and chose the new wording anyway.

Two adjustments were made to what the client supplied, both on length alone:

- The title as given — "Business Consulting & Registration Services in India |
  Raulji Group" — was 67 characters, past the ~60 where Google truncates and
  longer than any of the other 94 pages. "Services" was dropped, giving 58.
- The description as given was 163 characters. "business structure selection"
  became "business structuring", the term already used in `SITE.description`
  and rule 8, giving 155.

Both still lead with consulting and stay India-wide, which is what the rest of
this rule requires. Every page's title and description is checked against
those limits by the crawl recorded in `docs/seo-route-inventory.md`.

**Resolved 2026-10-16 — superseded 2026-10-18 for the homepage title, the
homepage description and the H1, by the note above.** The rest of this
resolution stands: the sheet's other rows were applied, and its homepage row
is still not the wording in use. Kept as the record of how the decision moved.

The client's metadata and keyword sheet of 15 Oct 2026
recommended a different homepage title ("Raulji Group | Business Registration &
Consulting, Gujarat") and a registration-led description, and also asked for the
homepage H1 to be changed to something carrying a keyword. The client decided:
keep this rule's title and description, and keep the H1 as
"We Don't Just Build Businesses. We Build Futures." (rule 4). Every other page in
that sheet was updated. Do not re-apply the sheet's homepage row.

Noted for the record: the sheet's own rationale column says "business registration
in Gujarat" belongs to `/gujarat/` and that the homepage should target the brand,
which its recommended homepage title contradicted.

## 6. Homepage sections

Header → Hero → The Raulji Group → Business Consulting → Our Business Solutions →
Why Raulji Group → How We Work → Our Group / Raulji Technologies → Who We Help →
Featured Services → Insights / Blog → Final CTA → Corporate Footer.

Keep sections visually distinct. Do not create excessive scrolling just for SEO.

## 7. About / The Raulji Group

Heading: **The Raulji Group**. Subheading: *Leadership Built on Relationships.
Trust Built for the Long Term.*

Explain who Raulji Group is, what the group focuses on, how it approaches business,
the long-term relationship focus, and the consulting-led positioning. Detailed
company history belongs on `/about/`.

Do NOT use "Founded by Raulji Brothers and Sons" unless verified and approved as
official company history.

## 8. Consulting is the primary focus

Business Consulting is the primary focus of Raulji Group. Dedicated pillar:
`/services/business-consulting/`. The homepage introduces consulting concisely.

Possible positioning: *Clearer Decisions. Stronger Business Direction.*

Only include consulting services Raulji Group actually provides. Potential areas:
business strategy, business planning, business growth, business advisory, business
structuring, operational guidance, expansion planning. **Do not invent services.**

## 9. Service pillar architecture

Primary pillars: **Business Consulting**, **Business Registration**,
**Insurance Services**. Technology & Digital is represented through the separate
Raulji Technologies brand.

## 10. Business registration

An important service pillar, NOT the entire Raulji Group identity.

- `/services/business-registration/` (pillar)
- `/services/pvt-registration/`
- `/services/llp-registration/`
- `/services/partnership-registration/`
- `/services/proprietorship-registration/`

Audit and improve the existing Pvt Ltd and LLP pages. Do not unnecessarily change
their URLs.

## 11. Registration service pages

Hero → Service overview → Who is it for? → Key features / considerations →
Eligibility / requirements → Documents → Process → What Raulji Group handles →
Pricing / package information → FAQs → Comparison / alternatives → CTA → Contact →
Disclaimer.

Only legally accurate information. No legal claims without verification.

## 12. Pricing rule

The homepage is NOT a pricing page. No large package pricing tables on the homepage.

Service page = overview + starting information + CTA. Detailed packages live in a
dedicated pricing area (e.g. `/pricing/`) or service-specific pricing sections where
that is clearer. Do not duplicate pricing content across pages.

Every price must be verified before publishing. Clearly distinguish Raulji Group
professional/service fee vs government/statutory fees vs third-party charges. Never
say "all inclusive" unless it is. **Never invent prices.**

**Homepage exception, 2026-12-19, by client instruction.** The client asked for a
structure comparison table on the homepage with timelines and starting fees, which
rules 3 and 12 keep off it. They were shown that conflict and chose a compact
version, so it is recorded here rather than left to contradict the code:

- `components/shared/structure-fee-table.tsx`, one card per structure since 2027-01-02,
  one row before that: Best For,
  Typical Timeline, Approx. Starting Fee, Compliance Level. No packages, no
  inclusions list. Every row links to its service page, and the table links to
  `/compare/`.
- Nothing is typed twice. Fees come from `PROFESSIONAL_FEE`, the rest from
  `STRUCTURE_META`. Partnership and Proprietorship show "Quoted on enquiry"
  because no fee for them is verified. The client's brief asked for "₹X,XXX"
  placeholders; a placeholder price on a live page was declined.
- One Person Company was in the brief and is **not** in the table, because the
  group does not offer it (rule 8).
- The footnote says the figure is Raulji Group's professional fee and that
  government fees, DSC and stamp duty are at actuals.

The exception covers this table only. Full pricing tables and package detail
still stay off the homepage.

**Free 15-minute structure consultation, confirmed 2026-12-19.** The client
confirmed this as a real offer, so the table's WhatsApp CTA names it. That
confirmation covers only this offer. "Free first consultation" in general and any
response-time promise are still unverified (rule 23).

## 13. No fake claims — NON-NEGOTIABLE

Never invent: client numbers · years in business · awards · testimonials · reviews ·
revenue · offices · employee count · success rates · retention rates · government
affiliations · certifications · partnerships · case studies · customer logos ·
"No.1" · "Best" · "Fastest" · "Guaranteed" · "100% success" · fake statistics.

Audit existing content for these. If unverifiable, REMOVE — do not replace with
other invented numbers.

**Testimonials, 2026-12-19.** The client asked for a homepage testimonials section
with placeholders to replace later. It is built so that no placeholder can ever
ship: `lib/testimonials.ts` starts empty and the section renders nothing until it
holds real entries. Add one only when the client named has approved both the
wording and the use of their name in writing. No Review schema is emitted for
these.

## 14. Technology brand

Raulji Technologies stays a separate brand: https://rauljitechnologies.com/

Raulji.com may introduce it ("Technology, software, AI and digital transformation
solutions") with a CTA "Explore Raulji Technologies". Do NOT duplicate the full
technology service catalogue on Raulji.com.

## 15. Outdated services

**Resolved 2026-09-16.** The client confirmed that Legal & Compliance, Finance
Advisory and GST/DIN/MCA are not Raulji Group services. They were removed from
`lib/secondary-services.ts` and their URLs 301 to the homepage at the client's
explicit instruction, which is a documented exception to the rule below about
redirecting only to genuinely relevant destinations. Insurance, IT, Digital,
Private Limited Compliance and LLP Compliance were confirmed as staying.

**Also resolved 2026-09-16.** The client's final brief proposed a different
header navigation (section 29) and a different enquiry button label
(section 11). The client chose to keep both as specified here: the navigation
in rule 16, and "Get Business Guidance" in rule 23.

**Redirect destinations revised 2026-10-16.** The client's technical SEO audit
of 15 Oct 2026 (TF-02) reassigned three of the discontinued URLs, and that
supersedes the 2026-09-16 instruction to send them to the homepage:

| URL | Was | Now |
| --- | --- | --- |
| `/services/legal/` | 301 homepage | 301 `/services/business-registration/` |
| `/services/finance/` | 301 homepage | 301 `/services/` |
| `/services/land-investment/` | 301 `/services/` | **410 Gone** |

`/rentals/` was already 410 and stays 410. The new destinations are what rules
15 and 37 ask for, so the documented exception above no longer applies to
these three.

**GST reversed 2026-12-16, by client instruction.** The 2026-09-16 decision
above recorded that GST/DIN/MCA was not a Raulji Group service. The client
asked on 2026-12-16 for a page covering GST registration and the GST
certificate, so that businesses needing a GST certificate reach this site and
contact the group. That instruction supersedes the GST half of the 2026-09-16
decision. What changed, and what did not:

- **GST registration is now a service**, at `/services/gst-registration/`, with
  a navigation entry, a footer entry, a card on `/services/`, and an enquiry
  option of its own. The content lives in `lib/gst.ts`.
- **Scope, as the client set it:** one-time GST portal work only — new
  registration, amendment of an existing registration, and cancellation.
  Monthly and quarterly return filing (GSTR-1, GSTR-3B) is **not** offered, and
  the page says so in its own section and again in an FAQ. Saying nothing would
  have let a reader assume it (rule 8: do not invent services).
- **Fee:** ₹3,999 plus GST, the client's figure, for a new registration. It is
  held once in `GST_FEE` in `lib/gst.ts`. The government fee for a GST
  application is nil, which is stated beside the fee everywhere it appears so
  no reader can take ₹3,999 for a total that includes a statutory charge
  (rule 12). Amendment and cancellation are quoted on enquiry; no figure for
  them is published, because none is verified.
- **`/services/gst-din-mca/` now 301s to `/services/gst-registration/`** rather
  than to the homepage. The homepage destination only ever existed because
  there was no relevant page to send it to, which is the exception rule 15
  records. There is one now, so the exception is spent for this URL.
- **DIN and MCA filing are still not services in their own right.** They remain
  part of the registration pillar. Only GST was reversed.
- **GST is deliberately not a business structure.** It is not an entry in
  `lib/services.ts` and must not become one: that file drives the four-structure
  comparison, `/compare/`, the structure diagrams and the registration
  navigation, and a tax registration in that list would misdescribe the service
  architecture of rule 9.
- **Rule 23's enquiry options gained "GST Registration".** Rule 23 fixes that
  list and does not name GST, so this is recorded rather than done quietly. The
  alternative was filing every GST enquiry under "Other", which is the problem
  the insurance option was added to fix on 2026-10-23.

Every statutory statement on the new pages was verified on 2026-12-16 against
the GST portal's own user manuals and CBIC, or carried over from
`lib/blog/articles/gst-registration-gujarat.ts`, which was verified the same way
on 2026-10-23. Three things were deliberately left out because no official
source for them was read: the final return's deadline, the revocation window,
and the penalty for supplying without registration. Secondary sites also
describe a November 2026 replacement of Rule 20 allowing electronic
cancellation without an officer; it could not be confirmed against CBIC and is
absent. See the header of `lib/gst.ts` before adding any of them.


Audit for Land Investment, Rentals, Finance, Legal & Compliance and other
discontinued services. If no longer part of current strategy, remove from main
navigation, homepage, service listings, footer and internal links.

Do NOT delete URLs without an SEO migration plan. For every discontinued URL decide
301 redirect **or** 410 Gone. Only redirect to a genuinely relevant destination.
Never redirect unrelated pages simply to preserve SEO.

## 16. Header

Communicates Raulji Group first. Suggested nav: About · Consulting · Services ·
Gujarat · Group · Resources · Contact. Primary CTA: **Talk to an Expert**.

Services dropdown: Business Consulting · Business Registration (Private Limited,
LLP, Partnership, Proprietorship) · Insurance Services · Technology & Digital
(Explore Raulji Technologies).

Keep navigation clean. Do not overcrowd the header.

## 17. Gujarat

Raulji Group is NOT Gujarat-only — the homepage carries India-wide positioning.
Gujarat is an important geographic SEO market.

`/gujarat/` focuses on business registration support across Gujarat. Create
root-level city pages where there is genuine business/SEO value:

`/ahmedabad/` `/vadodara/` `/surat/` `/rajkot/` `/gandhinagar/` `/anand/` `/nadiad/`
`/bharuch/` `/ankleshwar/` `/vapi/` `/valsad/` `/navsari/` `/bhavnagar/` `/jamnagar/`
`/junagadh/` `/godhra/` `/dahod/` `/halol/` `/mehsana/` `/patan/` `/palanpur/`
`/himmatnagar/` `/modasa/` `/morbi/` `/surendranagar/` `/bhuj/` `/gandhidham/`

Do NOT create `/gujarat/panchmahal/godhra/` or any district-nested URL.

**City + service URLs: resolved 2026-09-16.** This rule originally banned service ×
city URLs outright. The later client brief (its sections 16 and 21) requires them
"where commercially justified" and gives `/ahmedabad/llp-registration/` as the
example, which contradicted this rule. Client decision: build them for five
priority cities only, with hand-written local content per page.

- Permitted: Ahmedabad, Vadodara, Surat, Rajkot and Gandhinagar, each × the four
  registration structures. Twenty URLs, no more.
- Every one of those pages must carry local content written for that city and that
  structure. A page that would only differ by a substituted city name must not ship.
- All other cities keep one page covering all four structures.
- Do not extend this set without a further client decision.

**Extended 2026-10-16, by client decision.** The client's Website SEO
Implementation Prompt (15 Oct 2026) is that further decision. It permits, in
addition to the twenty above:

- Private Limited and LLP pages for eight tier-2 towns: Anand, Bharuch, Vapi,
  Jamnagar, Bhavnagar, Mehsana, Gandhidham, Ankleshwar. Sixteen URLs.
- GST registration pages for the five priority cities, **only if** Raulji Group
  offers GST registration. Five URLs. — **condition met 2026-12-16; built.**
- Four `/gujarat/{structure}/` pages, which are state-level, not city-level.

The conditions are not relaxed: each page still needs hand-written local
content, and the prompt adds a quality gate of its own (at least six of eight
local fields filled) below which the page ships `noindex` and stays out of the
sitemap and out of every automatic link module. The client's own technical
audit also sets the release order: these ship in the last batch, and only for
towns whose hub page is already indexed.

Still forbidden, from the same prompt's Appendix C: structure pages for the
other twenty towns, compliance x city, industry x city, industry x structure,
add-on service x city other than GST in the five cities, locality pages inside
cities, "near me" pages, and per-city cost pages.

**Built 2026-12-16: the five city GST pages.** `/ahmedabad/gst-registration/`,
and the same for Vadodara, Surat, Rajkot and Gandhinagar. Five URLs, and the
rest of this rule's conditions were applied rather than waived:

- Each page is written for its own city. What differs is the question local
  businesses actually arrive with — job-work income in Surat, vendor onboarding
  in Vadodara and Rajkot, commission income in Ahmedabad's trading markets, a
  GIFT City SEZ unit in Gandhinagar — because those are different GST answers,
  not one answer in five places. Content is in `lib/city-gst.ts`.
- The quality gate is enforced in code, not by memory: `localFieldScore()` in
  that file counts eight local fields, and a page below six ships `noindex` and
  is absent from the sitemap and from every automatic link module, because
  `GST_CITY_LINKS` excludes it.
- A sixth city fails the build. Extending the list still needs a further client
  decision, and Appendix C's other prohibitions are untouched.

**Gujarat-first wording, 2026-12-19, by client instruction.** The client asked
for a Gujarat-first homepage title, description and H1. They were shown that
rules 4, 5 and this rule keep the homepage India-wide, and that the search results
for those terms are led by dedicated state pages, and chose to put the wording on
`/gujarat/` instead:

- `/gujarat/` title: "Business Registration & Consulting in Gujarat | Raulji Group"
  (the client's 69 characters cut to 60). The description was cut from 189 to 154
  characters and keeps "partnership", so the structure + state queries behind the
  2026-10-22 retitle still match.
- The homepage title and H1 are unchanged. One line under the hero copy names the
  Gujarat hubs, and the coverage section's chips are Vadodara (HQ), Ahmedabad,
  Surat, Rajkot, Anand, Godhra and Gandhinagar.
- "100% online incorporation" was not used (rule 13). The site says company and LLP
  incorporation is filed online for founders in any state, which is verified;
  partnership and shop registrations are state processes and are not claimed as
  online everywhere.
- "GST compliance" was not used as a keyword: GST return filing is not offered
  (rule 15).

The original concern stands and is not weakened: do not create thousands of thin
location pages, and do not mass-generate by template.

## 18. Location UX

No huge list of city names in the footer. Use **Explore All Locations**, which opens
a searchable location drawer — right-side drawer/modal on desktop, full-screen panel
on mobile. Search placeholder: "Search your city or town...". Include popular
locations, alphabetical locations, search.

Accessibility: ESC close · keyboard navigation · focus management · body scroll lock ·
accessible buttons · click-outside close where appropriate.

## 19. Internal linking

Deliberate system, natural descriptive anchor text, no over-optimisation.

- **Homepage →** Business Consulting, Business Registration, Insurance, Gujarat,
  Raulji Technologies, About, Resources
- **Registration pillar →** Pvt Ltd, LLP, Partnership, Proprietorship
- **Each registration page →** pillar, other structures, consulting where relevant,
  Gujarat, relevant city page, Contact/CTA
- **Consulting pages →** related consulting pages, relevant business services, Contact
- **Gujarat →** city pages, Business Registration, registration service pages
- **City pages →** registration pillar, four registration services, Gujarat, Contact

## 20. SEO

Every indexable page: unique title · unique meta description · canonical · one H1 ·
logical H2/H3 · breadcrumbs · internal links · image alt text · OG title/description/
image/URL · Twitter metadata · sitemap inclusion · robots directives.

Schema where appropriate: Organization, WebSite, BreadcrumbList, Service, FAQPage
(only if visible and valid), Article for blog content. Never add fake structured data.

## 21. SEO content quality

Do not write for word count. Every paragraph should help the user.

Avoid keyword stuffing, repetitive city names, repeated service names, AI filler,
"In today's fast-paced world" introductions, unnatural keyword combinations.

## 22. CRO

Primary CTA: **Talk to an Expert**. Others: Discuss Your Business · Get Business
Guidance · Explore Consulting · Explore Services · Start Your Business.

Do not use "Register Now" everywhere.

## 23. Consultation form

Fields: Full Name · Mobile Number · Email · Business / Company Name · City ·
"What do you need help with?" (Business Consulting / Business Registration /
Insurance / Technology / Digital / Other) · Message.

Button: **Get Business Guidance**

Success: "Thank you. Your enquiry has been received. A Raulji Group representative
will contact you using the details provided."

Do not promise response times unless verified.

## 24. Design system

Use the real Raulji logo. Brand colours: Raulji Blue, Dark Navy, White, Light Grey.

Use clean typography, premium spacing, strong hierarchy, subtle borders, subtle
shadows, professional photography, realistic business imagery, minimal animation.

Avoid over-designed UI, excessive gradients, excessive rounded cards, excessive
floating elements, fake AI people, generic SaaS design.

## 25. Responsive design

Test 320 · 375 · 390 · 414 · 768 · 1024 · 1280 · 1440px+. No horizontal overflow.

Tables: proper table on desktop, responsive cards or controlled horizontal scroll on
mobile. Mobile-friendly forms. Accessible mobile hamburger menu. Full-screen mobile
location drawer.

## 26. Accessibility

WCAG 2.2 AA where practical: semantic HTML · accessible labels · keyboard navigation ·
focus states · correct heading hierarchy · accessible accordions · accessible drawers ·
good contrast · alt text · ARIA only where necessary.

## 27. Performance

Optimise Core Web Vitals (LCP, INP, CLS). WebP/AVIF, responsive images, lazy loading,
correct image dimensions, lightweight CSS/JS, caching, compression, minimal
third-party scripts.

No heavy animations for appearance. Do not load unnecessary city data on initial page
load.

## 28. OG / social sharing

Every important page needs a professional OG image.

- Homepage: Raulji Group — We Don't Just Build Businesses. We Build Futures.
- Service: Service name + Raulji Group
- City: Business Registration in [City] | Raulji Group

No unreadable or generic images.

## 29. Analytics

Track: page_view · primary_cta_click · phone_click · email_click · whatsapp_click ·
form_view · form_start · form_submit · service_card_click · city_page_click ·
gujarat_page_click · technology_click.

Do not collect unnecessary sensitive data.

## 30. Footer

Corporate and clean.

Brand: Raulji Group. Tagline: Leadership Built on Relationships. Trust Built for the
Long Term.

Columns: Business Consulting, Business Registration (Private Limited, LLP,
Partnership, Proprietorship), Insurance · Group (About, Team, Gujarat, Raulji
Technologies, Contact) · Resources (Blog, Business Guides, FAQs) · Legal (Privacy,
Terms, Disclaimer).

Contact: +91 8511187689, admin@raulji.com. Button: **Explore All Locations**.

Do NOT put every city in the footer.

## 31. Page purpose rule

Every page has ONE primary purpose.

| Page | Purpose |
| --- | --- |
| Homepage | Brand + trust + overview + navigation |
| Consulting pillar | Consulting SEO + lead generation |
| Registration pillar | Registration overview + navigation |
| Registration service | Detailed SEO + conversion |
| Pricing | Pricing clarity |
| Gujarat | Geographic hub |
| City | Local SEO + service discovery |
| About | Company story |
| Blog | Educational authority |
| Contact | Conversion |

## 32. Mobile sticky CTA

Consider a clean sticky bar: Call · Talk to an Expert · Start Your Business. Must not
block content.

## 33. Blog / content strategy

Supports consulting authority and service SEO. Topics: business strategy, planning,
growth, entrepreneurship, business structures, registration education, business
technology, AI for business, leadership, operational improvement.

Do not publish generic AI-written articles to increase page count. Every article must
provide genuine value.

## 34. AI content rule

AI may assist with drafting, but final content must feel human-written and
business-specific. Do not publish obvious AI patterns ("In today's rapidly evolving
business landscape...", "Whether you're a startup or established enterprise...",
"Unlock your full potential...", "Take your business to the next level...") unless
genuinely appropriate. Use specific, useful language.

## 35. SEO + CRO balance

Never sacrifice UX for SEO. No huge keyword text blocks. No hidden keywords. No
duplicate city pages. No duplicate service pages. No thin content. No
over-optimisation.

## 36. Security / trust

Contact forms protected against spam: validation, rate limiting where appropriate,
CAPTCHA/anti-spam if needed, secure submission, privacy notice. Do not expose
personal data.

## 37. Redirect strategy

Before deleting or renaming URLs, create a complete URL inventory. Classify every old
URL: KEEP · UPDATE · REDIRECT · 410 · NOINDEX.

Do not lose existing SEO value unnecessarily. Do not redirect unrelated pages.

## 38. Technical QA

Before final deployment test: all links · all CTAs · forms · phone links · email
links · navigation · mobile menu · location drawer · breadcrumbs · canonicals ·
sitemap · robots.txt · schema · OG images · 404 · redirects · image loading ·
performance · accessibility · responsive layouts.

## 39. Current strategic decision

- Raulji Group homepage = CORPORATE GROUP
- Business Consulting = PRIMARY FOCUS
- Business Registration = IMPORTANT SERVICE PILLAR
- Insurance = SUPPORTING SERVICE
- Raulji Technologies = SEPARATE TECHNOLOGY BRAND
- Gujarat = IMPORTANT LOCAL SEO MARKET
- Detailed service pages = SEO + CRO
- Pricing = SEPARATE / DEDICATED PRICING AREA

## 39A. Languages

**Added 2026-12-24, by client instruction.** The site is in English, Hindi and
Gujarati.

- English is the default and its URLs did not change. Hindi is under `/hi/`,
  Gujarati under `/gu/`, with the same path after the prefix.
- Translated: every page except the ones named below, plus navigation, footer,
  enquiry form, consent banner and confirmation page. The list is
  `LOCALISED_PATHS` in `lib/i18n/config.ts`. Extended 2026-12-25, by client
  instruction, to the 33 city pages, team, clients, the two technology pages and
  the legal pages.
- The 29 guides are translated as shorter versions, in `lib/i18n/content/blog/`.
  Dates, author, phone number and official sources are read from the English
  article. A test fails if a translation states a rupee amount its English
  article does not, so a change to a figure has to be made in all three. A new
  guide needs its slug in `lib/i18n/blog-slugs.ts` and both translations.
- Not translated: the 25 city + service pages and `/refund-policy/`. They carry
  no hreflang.
- City pages: each city has its own text in `lib/i18n/content/cities.ts`, and a
  test fails if two cities share any (rule 17).
- Legal pages say that the English text prevails. They need a reviewer who can
  read legal Hindi and Gujarati.
- The header carries a language dropdown, and the footer the three links.
- Never publish machine-translated text without a fluent reader's review. A
  translated page may be shorter than the English one; it may not state a figure
  or claim the English page does not (rules 11 to 13). When a fee, form or
  deadline changes in English, change it in `lib/i18n/content/` too. Fees are read
  from the same constants.
- The enquiry form sends the CRM the same English option values in every language.
- `scripts/seo-validate.mjs` fails the build if hreflang is not reciprocal or
  `<html lang>` is wrong. The sitemap stays `<loc>` and `<lastmod>` only.

**Design changes made with it.** The homepage hero was redesigned on 2026-12-24
and put back on 2026-12-25 at the client's request: the light layout with the
office towers is the approved one. Do not redesign it without being asked. The
closing section shows the Laxmi Vilas Palace, Vadodara, in place of a Toronto
skyline. The glow, dot-grid, tilt and cursor-spotlight effects and the About
page's word marquee were removed (rules 1, 24 and 27).

**Green design, 2027-01-02, by client instruction.** The client asked for the layout
and colour combination of rauljitechnologies.com/shopify-services/ on raulji.com,
approved the homepage from a local preview, and asked for the service pages to follow.
This replaces the colours and the white header of the two notes above, and rule 24's
colour list.

- Colours: deep green `#004c3f`, darker `#00382e`, lime `#95bf47`, lime on dark
  `#b9d87c`, tint `#e6f1d8`, mist `#f4f8f1`, ink `#0e211c`.
- The header is a plain full-width green bar with the white logo, the same at every
  scroll position. It is still not a floating pill.
- Heroes are centred over a large framed photograph (`HomeHero`, and `ServiceHero` in
  `components/pages/service-kit.tsx`). Section headings are centred unless they share a
  row (`SectionHead`).
- Shared pieces: `structure-cards.tsx` (photograph cards, timeline bars),
  `benefit-cards.tsx`, `hero-stage.tsx`. Nothing advances by itself.
- Not copied: the Shopify page's conversion figures, rating, project counts and client
  reviews, which are Raulji Technologies' (rule 13), its AI photographs and its dotted
  ground (rules 1 and 24).

**Page colours and photographs, 2027-01-02, by client instruction, approved the
same day.** Colours are `th-*` tokens: the palettes are in `app/globals.css`, and a page
picks one with `data-theme` on its root. Never write a hex colour into a page.

- Brand blue (`:root`) is the whole site. The green was replaced on 2027-01-02, and the
  client also turned down maroon for Private Limited and purple for LLP: those pages are
  `navy` and `teal`, near relatives of the brand blue. Hindi and Gujarati match.
- Heroes fill the screen with one photograph and little text (`HomeHero`, `ServiceHero`).
  Do not add paragraphs to them: the Gujarat wording, timeline and definition moved to
  sections lower down.
- `PhotoBand` and `lib/page-photos.ts` add photographs to the pages that had few. They
  are licensed photographs already on the site. Captions name a subject and never claim
  that the people shown are the group's team or clients (rule 13).
- The footer follows rauljitechnologies.com's layout but holds only raulji.com's own
  pages, at the client's request: no link to, or social profile of, the sister brand.
  It names seven cities; the full list stays in the drawer. "See more about Raulji Group"
  under the disclaimer opens four short texts. Disclaimer is off the footer and linked
  from the legal pages. The photograph credits page was removed on 2027-01-03 along with
  the ten CC BY-SA photographs that needed it: never add a photograph that requires
  attribution.
- Offers live in `lib/offers.ts`. On 2027-01-02 the client set the first: Raulji Group's
  own fee is free on a customer's first LLP registration, and the customer pays the
  government fees. Set it to null to end it everywhere: the hero card, the strip
  at the top of English pages, the LLP page and the fee cards. The client turned down a
  separate landing page for it. The homepage also shows the free
  15-minute structure consultation. Add another offer, a limit or a deadline only when the
  client has set it (rules 12 and 13).
- New artwork is drawn, in `components/shared/illustrations.tsx`, and takes the page's
  colours. No AI-generated people or offices (rule 1).
- Dharmendrasinh Raulji is the only person named or pictured as the group's. Do not add
  other team members; `/team/` no longer reads the database list.

## 40. Final rule

**Layout language of Raulji Technologies, 2026-12-28, by client instruction.** The
client asked for raulji.com to share the look of rauljitechnologies.com, was shown a
preview, and chose the light hero and the existing brand colours. This replaces the
hero layout approved on 2026-12-25; the office-towers photograph is the same.

- Colours are unchanged: `#122640`, `#1872a3`, `#329fd2`. The Technologies blue is
  not used here.
- Buttons are pills with the arrow in a disc (`.btn-pill` in `app/globals.css`), and
  cards have an 18px radius. Inputs have 10px.
- The header is a plain white bar across the full width, the same on every page and
  at every scroll position. A floating pill was tried in blue and then in navy on
  2026-12-28 and the client disliked both, so do not bring it back without being
  asked.
- Main buttons are brand blue `#1872a3` and turn navy on hover. Tinted sections are
  `#eef5fa`.
- Second round, 2026-12-28, also asked for: content is up to 1264px wide inside a
  1328px container, the hero sets three service labels over the photograph, the
  registration cards carry photographs, "Why Raulji Group" is a row of photograph
  cards (`components/shared/photo-cards.tsx`), and the enquiry panel lists what
  happens next. The client does not want the header in the Technologies blue.
- Homepage: the services and the five steps are tabs (`components/shared/home-tabs.tsx`).
  Every panel is in the HTML. Nothing advances by itself.
- Inner pages follow it: sentence-case labels with no rule beside them, square icon
  boxes (numbers stay in circles), FAQs in a tinted tray (`FaqList`), and section
  headings in two colours (`components/ui/two-tone.tsx`). Hindi and Gujarati headings
  stay one colour, because the split is by English word order.
- Not copied from the Technologies site: its AI hero artwork and auto-advancing hero
  (rules 1 and 24), and its rating, project and years figures, which are not Raulji
  Group's (rule 13).

For every change, ask: does this make Raulji Group look more professional,
trustworthy, human, consulting-focused, clear, easy to use, search-engine friendly,
conversion friendly, scalable?

If not, do not add it. Never add content, design elements, statistics, services,
locations or claims merely because they look impressive.

**TRUTH + TRUST + UX + SEO + CRO > MORE CONTENT.**

The final result must look like a genuine professional Raulji Group website, not an
AI-generated website or a generic registration-agency template.
