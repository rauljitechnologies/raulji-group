import type { Article } from "../types";
import { GROUP_AUTHOR } from "../authors";

/**
 * Types of GST, and the return forms.
 *
 * The third GST guide, written on 2026-12-17 at the client's request for a
 * piece covering "how many types of GST" and "GSTR-1, GSTR-2, GSTR-3".
 *
 * DELIBERATELY DIFFERENT FROM THE OTHER TWO, which is the whole reason it can
 * exist without breaking master rule 35:
 *  - gst-registration-gujarat-guide answers whether you must register and how
 *    to apply.
 *  - gst-returns-after-registration-india answers what the filing cycle costs
 *    you in time and when each return is due.
 *  - this one is a reference map: the four tax components, the kinds of
 *    taxpayer, and which form is which. Due dates are summarised in one line
 *    and linked out to the returns guide rather than repeated, so the two do
 *    not compete for the same query.
 *
 * The reason the subject is worth a page at all is a correction. Readers ask
 * for "GSTR-1, GSTR-2 and GSTR-3" as though they were a sequence everyone
 * files. GSTR-2 is suspended, GSTR-3 was designed to be auto-drafted from a
 * form nobody files, and GSTR-3B is what is actually filed. An article that
 * answered the question as asked would be wrong; this one answers it and says
 * why the premise is off.
 *
 * Verified on 17 Dec 2026, all from the GST portal and CBIC:
 *  - "The facility to file GSTR-2 has been temporarily suspended as per
 *    directions of competent authority": GST portal manual, "Creation of
 *    Inward Supplies Return". Quoted in the article because the wording is
 *    the point.
 *  - GSTR-3 is auto-drafted from the information in GSTR-1 and GSTR-2: same
 *    source family, which is why it never became operational.
 *  - GSTR-2A is the auto-drafted replica of GSTR-2 built from suppliers'
 *    GSTR-1; GSTR-2B is a read-only static auto-drafted ITC statement built
 *    from GSTR-1/1A, GSTR-5 and ISD GSTR-6 plus ICEGATE import data, and "you
 *    don't have to file Form GSTR-2B": GST portal, "FAQs > Viewing Form
 *    GSTR-2B".
 *  - GSTR-7 is filed by persons who deduct tax at source; GSTR-8 is the TCS
 *    statement filed by e-commerce operators; GSTR-5 by non-resident foreign
 *    taxpayers; GSTR-6 is the monthly Input Service Distributor return: GST
 *    portal user guide pages for each form.
 *  - CGST and SGST are payable on intra-State supply and IGST on inter-State
 *    supply, with UTGST in place of SGST in a Union Territory, and the
 *    compensation cess is levied separately under its own Act: CBIC GST
 *    concept and FAQ material.
 *
 * NOT STATED, on purpose, and consistent with the other two guides: no rate,
 * no late fee, no interest figure, and no GSTR-9 turnover threshold or due
 * date. GSTR-9 is named in the form map because leaving it out would be a hole
 * a reader notices, but its applicability limit could not be read from an
 * official source on 17 Dec 2026, so the article says to confirm it rather
 * than printing a number from a secondary site (master rule 13).
 */
export const gstTypesAndForms: Article = {
  slug: "types-of-gst-and-return-forms-india",
  title: "Types of GST and the Return Forms: CGST, SGST, IGST and GSTR-1",
  metaTitle: "Types of GST and GST Return Forms Explained",
  metaDescription:
    "The four components of GST, the kinds of registered taxpayer, and what each GSTR form is for. Including why GSTR-2 and GSTR-3 are not forms you file.",
  excerpt:
    "Two different questions get asked as one: how many types of GST are there, and what are GSTR-1, GSTR-2 and GSTR-3. The first has a clean answer. The second has a surprising one, because two of those forms are not in use.",
  category: "Business Registration",
  published: "2026-12-17",
  updated: "2026-12-17",
  readMinutes: 10,
  primaryKeyword: "types of GST",
  secondaryKeywords: [
    "CGST SGST IGST difference",
    "GSTR-1 GSTR-2 GSTR-3",
    "GST return forms list",
    "GSTR-2A and GSTR-2B",
  ],
  searchIntent:
    "Informational. Someone trying to map the GST system: which taxes make it up, which apply to their sale, and which of the many GSTR forms actually concern them.",
  author: GROUP_AUTHOR,
  image: "gst-types",
  covers: [
    "The four components of GST, and which of them applies to a given sale",
    "Why one sale attracts CGST and SGST and another attracts IGST instead",
    "The kinds of registered taxpayer, from regular to composition to casual",
    "What GSTR-1, GSTR-2 and GSTR-3 actually are, and why only one of them is filed",
    "A map of every main GSTR form: who files it, and how often",
  ],
  keyTakeaway: {
    heading: "The short answer: how many types of GST, and how many forms?",
    body: "GST has **four components**: **CGST** and **SGST** apply together to a sale inside one state, **UTGST** replaces SGST in a Union Territory, and **IGST** applies on its own to a sale between states. A **compensation cess** applies on top for certain goods. On the forms: a regular business files **GSTR-1** and **GSTR-3B**. **GSTR-2 is suspended** and **GSTR-3** was never brought into use, so neither is a form you file.",
    points: [
      "The tax does not change the price split for your customer. It changes which government is paid.",
      "GSTR-2A and GSTR-2B are statements you read, not returns you file.",
      "Which forms apply to you depends on the kind of taxpayer you registered as, not on your turnover alone.",
    ],
  },
  body: [
    {
      kind: "p",
      text: "Two separate questions tend to arrive together. One is about the tax: how many kinds of GST are there, and which one goes on an invoice. The other is about the paperwork: what GSTR-1, GSTR-2 and GSTR-3 are, and which of them a business has to file. This guide answers both, in that order, and corrects the premise of the second one, because two of the three forms in it are not in use.",
    },

    { kind: "h2", id: "components", text: "How many types of GST are there?" },
    {
      kind: "answer",
      text: "Four components, not four separate taxes you choose between. **CGST** is the Central share, **SGST** the State share, **UTGST** the Union Territory equivalent of SGST, and **IGST** the integrated tax on inter-state supply. A **compensation cess** is levied separately on specified goods under its own Act. Which combination applies is decided by where the supply goes, not by what you sell.",
    },
    {
      kind: "table",
      caption: "The components of GST, and when each applies",
      columns: ["Component", "Who it goes to", "When it applies"],
      rows: [
        ["CGST", "The Central Government", "Every intra-state supply, alongside SGST or UTGST"],
        ["SGST", "The State Government", "An intra-state supply, where supplier and place of supply are in the same state"],
        ["UTGST", "The Union Territory", "In place of SGST, where the supply is inside a Union Territory"],
        ["IGST", "The Centre, then apportioned", "An inter-state supply, on its own rather than alongside CGST"],
        ["Compensation cess", "The compensation fund", "On specified goods only, in addition to the above"],
      ],
      rowHeader: true,
    },
    {
      kind: "p",
      text: "The practical point for a business in Gujarat is that this is an accounting split rather than a different price. A sale that attracts CGST and SGST and a sale that attracts IGST can carry the same total tax; what differs is which government receives it and which heads appear on your invoice and in your return.",
    },

    { kind: "h2", id: "which-applies", text: "Which GST applies to a particular sale?" },
    {
      kind: "answer",
      text: "Compare the location of the supplier with the place of supply. Same state, and the sale is **intra-state**: charge CGST and SGST. Different states, and it is **inter-state**: charge IGST. For goods the place of supply is usually where the goods are delivered; for services the rules differ by type of service.",
    },
    {
      kind: "example",
      title: "The same product, two invoices",
      text: "A trader in Vadodara sells identical consignments to a buyer in Surat and a buyer in Mumbai. The Surat invoice carries CGST and SGST, because both ends are in Gujarat. The Mumbai invoice carries IGST. Nothing about the goods changed. The buyer's address did, and that is what the law looks at.",
    },
    {
      kind: "warning",
      title: "Getting this wrong is expensive in both directions",
      text: "Charging CGST and SGST on what was actually an inter-state supply, or the reverse, means the tax was paid under the wrong heads. Correcting it is a process, and in the meantime your customer may be unable to claim the credit. If a significant part of your sales crosses state lines, settle the place-of-supply position for your particular goods or services before you start invoicing, not after.",
    },
    {
      kind: "p",
      text: "Inter-state supply matters for a second reason that catches small businesses: sending **goods** to another state makes GST registration compulsory from the first such sale, whatever your turnover. That rule, and the thresholds that apply to everyone else, are covered in our [GST registration guide for Gujarat](/blog/gst-registration-gujarat-guide/).",
    },

    { kind: "h2", id: "taxpayer-types", text: "What are the types of GST registration?" },
    {
      kind: "answer",
      text: "A GST registration is granted in a category, and the category decides which forms you file. The common ones are the **regular taxpayer**, the **composition taxpayer**, the **casual taxable person**, the **non-resident taxable person**, the **Input Service Distributor**, and persons registered to deduct or collect tax at source.",
    },
    {
      kind: "list",
      items: [
        "**Regular taxpayer.** The default. Charges GST, claims input tax credit, files GSTR-1 and GSTR-3B.",
        "**Composition taxpayer.** Pays a flat levy on turnover instead, cannot charge GST on invoices or claim credit, and cannot make inter-state outward supplies of goods. Files a quarterly statement and one annual return.",
        "**Casual taxable person.** A business with no fixed place of business in the state, supplying here temporarily, such as an exhibitor at a trade fair. Registers before supplying, for a limited period.",
        "**Non-resident taxable person.** A supplier based outside India making taxable supplies here. Files in Form GSTR-5.",
        "**Input Service Distributor.** A head office distributing input tax credit to its own units. Files the monthly Form GSTR-6.",
        "**TDS deductor and TCS collector.** Government departments and similar bodies deducting tax file GSTR-7; e-commerce operators collecting tax at source file GSTR-8.",
      ],
    },
    {
      kind: "note",
      title: "Most businesses are only ever one of these",
      text: "A shop, a workshop, a consultancy or an online seller is a regular taxpayer unless it has specifically opted into composition. The rest of the list exists because the law has to cover marketplaces, government buyers and visiting suppliers, and it is worth knowing only so you can recognise that a form is not yours.",
    },

    { kind: "h2", id: "gstr-1-2-3", text: "What are GSTR-1, GSTR-2 and GSTR-3?" },
    {
      kind: "answer",
      text: "Only one of the three is a form you file. **GSTR-1** is the statement of your outward supplies and it is filed. **GSTR-2** was meant to be the matching statement of inward supplies, and the GST portal states that the facility to file it has been temporarily suspended. **GSTR-3** was designed to be auto-drafted from GSTR-1 and GSTR-2 together, so with GSTR-2 suspended it never became the return in use. What businesses actually file alongside GSTR-1 is **GSTR-3B**.",
    },
    {
      kind: "p",
      text: "This is worth stating plainly because the original design is still described all over the internet as though it were current. The system was meant to work by matching: you declare your sales, your supplier declares theirs, the two are reconciled, and the return falls out of the match. In practice the matching step was suspended and a summary return, GSTR-3B, was used instead. Nearly a decade later that is still the arrangement.",
    },
    {
      kind: "table",
      caption: "The three forms people ask about",
      columns: ["Form", "What it was for", "Position now"],
      rows: [
        ["GSTR-1", "Outward supplies, invoice by invoice", "Filed, monthly or quarterly"],
        [
          "GSTR-2",
          "Inward supplies, to be matched against suppliers' GSTR-1",
          "Filing facility temporarily suspended by the authority",
        ],
        [
          "GSTR-3",
          "A return auto-drafted from GSTR-1 and GSTR-2 together",
          "Not in use, because it depended on GSTR-2",
        ],
        ["GSTR-3B", "A summary of liability, credit and tax paid", "Filed, and the return that actually matters"],
      ],
      rowHeader: true,
    },

    { kind: "h2", id: "2a-2b", text: "If GSTR-2 is suspended, what are GSTR-2A and GSTR-2B?" },
    {
      kind: "answer",
      text: "Statements, not returns. **GSTR-2A** is auto-drafted from what your suppliers report in their GSTR-1, and it changes as they file. **GSTR-2B** is a static, read-only auto-drafted input tax credit statement, generated for each period from suppliers' GSTR-1 and GSTR-1A, from GSTR-5, from credit distributed through GSTR-6, and from import data. The GST portal is explicit that you do not have to file GSTR-2B.",
    },
    {
      kind: "list",
      items: [
        "**GSTR-2A is dynamic.** It keeps changing as suppliers file late, so it is a running view rather than a cut-off.",
        "**GSTR-2B is static for the period.** That is the point of it: a fixed statement of what credit is available to you, which is what makes reconciliation possible.",
        "**Neither is filed, and neither replaces your own records.** They are what you check your purchase register against before claiming credit in GSTR-3B.",
      ],
    },
    {
      kind: "p",
      text: "For a small business the practical use is simple: before you claim input tax credit for a period, compare your purchase records with GSTR-2B. A supplier who has not filed is the usual reason credit you expected is not there, and that is a conversation to have with the supplier rather than an adjustment to make quietly in your return.",
    },

    { kind: "h2", id: "form-map", text: "Which GST return forms exist, and who files each one?" },
    {
      kind: "answer",
      text: "Most businesses touch two of them. The rest apply to specific categories of taxpayer, and knowing which is yours is faster than reading all of them.",
    },
    {
      kind: "table",
      caption: "The main GST forms, and who they belong to",
      columns: ["Form", "Who files it", "Frequency"],
      rows: [
        ["GSTR-1", "Every regular taxpayer, for outward supplies", "Monthly, or quarterly under QRMP"],
        ["GSTR-3B", "Every regular taxpayer, summary and payment", "Monthly, or quarterly under QRMP"],
        ["GSTR-2A / GSTR-2B", "Nobody. Auto-drafted statements you read", "Generated for each period"],
        ["CMP-08", "Composition taxpayers, statement and payment", "Quarterly"],
        ["GSTR-4", "Composition taxpayers, annual return", "Yearly"],
        ["GSTR-5", "Non-resident foreign taxpayers", "For the period of registration"],
        ["GSTR-6", "Input Service Distributors, distributing credit", "Monthly"],
        ["GSTR-7", "Persons deducting tax at source, such as government bodies", "Monthly"],
        ["GSTR-8", "E-commerce operators collecting tax at source", "Monthly"],
        ["GSTR-9", "Regular taxpayers, annual return. Applicability depends on turnover", "Yearly"],
        ["GSTR-10", "A taxpayer whose registration is cancelled, as a final return", "Once"],
      ],
      rowHeader: true,
    },
    {
      kind: "note",
      title: "On GSTR-9 and the annual return",
      text: "GSTR-9 is the annual return for regular taxpayers, and whether it is compulsory for you depends on your turnover for the year. The limit and the due date are set by notification and have been changed more than once, so confirm the current position for your financial year on the GST portal or with a practitioner rather than relying on a figure in any article, including this one.",
    },
    {
      kind: "links",
      title: "The rest of the GST cluster",
      items: [
        {
          href: "/blog/gst-returns-after-registration-india/",
          label: "GST returns after registration",
          blurb: "The due dates, the QRMP quarterly option, and why a nil return is still due in a month with no sales.",
        },
        {
          href: "/blog/gst-registration-gujarat-guide/",
          label: "GST registration in Gujarat",
          blurb: "The thresholds, the compulsory cases, the documents and the REG-01 application.",
        },
        {
          href: "/blog/gst-ecommerce-marketplace-sellers-gujarat/",
          label: "GST for e-commerce and marketplace sellers",
          blurb: "Why the threshold usually does not decide it for anyone selling through a platform.",
        },
      ],
    },

    { kind: "h2", id: "cycle", text: "Monthly, quarterly or yearly: which cycle is yours?" },
    {
      kind: "answer",
      text: "A regular taxpayer files monthly by default, and may file quarterly under the QRMP scheme if aggregate turnover is up to Rs 5 crore, paying tax monthly by challan either way. A composition taxpayer pays and reports quarterly in CMP-08 and files one annual return in GSTR-4.",
    },
    {
      kind: "p",
      text: "The cycle is the part that decides how much work a registration actually costs you each year, so it is worth understanding before you register rather than after. The due dates, what a nil return is, and what happens if filing lapses are covered in detail in [GST returns after registration](/blog/gst-returns-after-registration-india/).",
    },

    { kind: "h2", id: "misconceptions", text: "Common misconceptions about GST types and forms" },
    {
      kind: "list",
      items: [
        '**"There are four separate GSTs and I pick one."** There are four components, and the transaction decides which apply. You do not choose.',
        '**"IGST is an extra tax on inter-state sales."** It is the integrated tax charged instead of CGST and SGST, not in addition to them.',
        '**"I need to file GSTR-1, GSTR-2 and GSTR-3."** GSTR-2 is suspended and GSTR-3 is not in use. A regular taxpayer files GSTR-1 and GSTR-3B.',
        '**"GSTR-2B is a return."** It is a read-only statement generated for you. Nothing is filed.',
        '**"Credit in GSTR-2B is automatically mine."** It is what your suppliers have reported. Check it against your own purchase records before claiming.',
        '**"Composition means no filing."** It means less filing: a quarterly statement and an annual return, with their own deadlines.',
      ],
    },
    {
      kind: "p",
      text: "If you are at the point of choosing a category rather than reading about them, that decision belongs with the registration itself. Raulji Group prepares and files [GST registrations, amendments and cancellations](/services/gst-registration/), and will tell you which category fits what you actually supply. We do not file monthly returns, so we have no reason to recommend the cycle that creates the most of them.",
    },
  ],
  faqs: [
    {
      q: "How many types of GST are there in India?",
      a: "Four components: CGST, SGST, UTGST and IGST, plus a compensation cess on specified goods. CGST and SGST apply together to a supply within one state, UTGST takes the place of SGST in a Union Territory, and IGST applies on its own to a supply between states.",
    },
    {
      q: "What is the difference between CGST, SGST and IGST?",
      a: "CGST is the Central Government's share and SGST the State Government's share of the tax on a sale within one state, charged together. IGST is the integrated tax charged on a sale between states, instead of CGST and SGST rather than in addition to them. The location of the supplier compared with the place of supply decides which applies.",
    },
    {
      q: "Do I need to file GSTR-1, GSTR-2 and GSTR-3?",
      a: "No. A regular taxpayer files GSTR-1 and GSTR-3B. The GST portal states that the facility to file GSTR-2 has been temporarily suspended, and GSTR-3 was designed to be auto-drafted from GSTR-1 and GSTR-2 together, so it did not come into use either.",
    },
    {
      q: "What is the difference between GSTR-2A and GSTR-2B?",
      a: "GSTR-2A is auto-drafted from what your suppliers report and keeps changing as they file, so it is a running view. GSTR-2B is a static, read-only input tax credit statement generated for each period from suppliers' GSTR-1 and GSTR-1A, GSTR-5, credit distributed through GSTR-6 and import data. Neither is filed by you.",
    },
    {
      q: "Which GST return does a composition taxpayer file?",
      a: "Not GSTR-1 and GSTR-3B. A composition taxpayer pays tax and furnishes a statement every quarter in Form GST CMP-08, and files one annual return in Form GSTR-4. All of the year's CMP-08 statements have to be filed before GSTR-4 can be.",
    },
    {
      q: "What is GSTR-9 and does every business file it?",
      a: "GSTR-9 is the annual return for regular taxpayers. Whether it is compulsory depends on your turnover for the financial year, and that limit and the due date are set by notification and have changed more than once. Confirm the current position for your year on the GST portal rather than relying on a figure in an article.",
    },
    {
      q: "Who files GSTR-7 and GSTR-8?",
      a: "GSTR-7 is filed by persons required to deduct tax at source, such as government departments, local authorities and notified bodies, when paying suppliers. GSTR-8 is the statement of tax collected at source, filed by e-commerce operators registered under GST on supplies made through their platform. Neither applies to an ordinary trading or service business.",
    },
    {
      q: "Does the type of GST change how much tax my customer pays?",
      a: "Generally no. The split between CGST and SGST on one hand and IGST on the other decides which government receives the tax and which heads appear on the invoice and in the return. What it does affect is your customer's credit if the wrong heads are charged, which is why the place of supply is worth settling before you start invoicing.",
    },
  ],
  related: [
    "gst-registration-gujarat-guide",
    "gst-returns-after-registration-india",
    "gst-ecommerce-marketplace-sellers-gujarat",
  ],
  services: [
    {
      href: "/services/gst-registration/",
      label: "GST registration",
      blurb: "The application prepared and filed, plus amendment and cancellation of an existing registration.",
    },
    {
      href: "/services/business-registration/",
      label: "Business registration",
      blurb: "The structure decision that comes before the tax registration: company, LLP, firm or proprietorship.",
    },
    {
      href: "/services/business-consulting/",
      label: "Business consulting",
      blurb: "Whether registration is required yet at all, and what the obligations will cost you once it is.",
    },
  ],
  sources: [
    {
      label: "GST portal user manual: Creation of Inward Supplies Return",
      url: "https://tutorial.gst.gov.in/userguide/returns/Creation_of_Inward_Supplies_Return.htm",
      supports:
        'That "the facility to file GSTR-2 has been temporarily suspended as per directions of competent authority", and that GSTR-3 was to be auto-drafted from the information in GSTR-1 and GSTR-2.',
    },
    {
      label: "GST portal user manual: FAQs on Viewing Form GSTR-2B",
      url: "https://tutorial.gst.gov.in/userguide/returns/FAQ_gstr2b.htm",
      supports:
        "That GSTR-2B is a read-only static auto-drafted input tax credit statement generated from suppliers' GSTR-1 and GSTR-1A, GSTR-5 and ISD GSTR-6 together with import data, and that a taxpayer does not have to file it.",
    },
    {
      label: "GST portal user manual: FAQs on Form GSTR-7",
      url: "https://tutorial.gst.gov.in/userguide/returns/GSTR7_FAQ.htm",
      supports:
        "That GSTR-7 is filed by persons who deduct tax at source when paying suppliers, including government departments, local authorities and notified persons.",
    },
    {
      label: "GST portal user manual: Form GSTR-8",
      url: "https://tutorial.gst.gov.in/userguide/returns/Manual_GSTR-8.htm",
      supports:
        "That GSTR-8 is the statement of tax collected at source filed by e-commerce operators registered under GST.",
    },
    {
      label: "CBIC: frequently asked questions on GST",
      url: "https://cbic-gst.gov.in/aces/Documents/faq-on-gst.pdf",
      supports:
        "That CGST and SGST are payable on intra-State supply and IGST on inter-State supply, with UTGST in place of SGST in a Union Territory, and that the compensation cess is levied under its own Act.",
    },
  ],
  disclaimer:
    "This article maps the GST components and return forms as published by the GST portal and CBIC and checked on 17 December 2026. It deliberately states no tax rate, late fee, interest rate or GSTR-9 turnover limit, because those are set by notification and change. It is not tax advice for your business.",
  cta: {
    title: "Not sure which GST category or forms apply to you?",
    body: "Tell us what you supply and to whom. We will say whether registration applies, which category fits, and what you will be filing before you commit to any of it.",
  },
};
