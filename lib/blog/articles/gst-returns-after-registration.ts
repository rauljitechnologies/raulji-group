import type { Article } from "../types";
import { GROUP_AUTHOR } from "../authors";

/**
 * GST returns after registration.
 *
 * Written on 2026-12-16, alongside the GST service page, and deliberately
 * educational: Raulji Group does not file GST returns, which the article says
 * in as many words. That is the point of it. Registration creates a recurring
 * obligation that starts on the date the GSTIN is granted, and a business that
 * registers without understanding the obligation is the one that comes back
 * with a year of unfiled nil returns. The call to action therefore points at
 * registration, where we can help, and tells the reader to settle who files
 * the returns before the first one is due.
 *
 * Verified on 16 Dec 2026 against the GST portal's own material:
 *  - GSTR-3B is a summary return, all normal and casual taxpayers file it, the
 *    monthly due date is the 20th, and the quarterly due date is the 22nd or
 *    24th depending on the State or UT: GST portal, "FAQs on Form GSTR-3B".
 *  - A nil GSTR-3B may be filed where there are no transactions and no
 *    liability, and cannot be filed where system-calculated interest is
 *    present for the period: same source.
 *  - QRMP is for aggregate turnover up to Rs 5 crore, quarterly GSTR-1 is due
 *    on the 13th of the month after the quarter, and tax for the first two
 *    months of the quarter is paid in Form GST PMT-06 by the 25th: GST portal,
 *    "Advisory on Quarterly Return with Monthly Payment scheme" and the QRMP
 *    FAQ on the same domain.
 *  - Form GSTR-4 is an annual return for composition taxpayers, due on the
 *    30th of the month after the financial year, and every CMP-08 for the year
 *    must be filed first: GST portal, "FAQs on Form GSTR-4 (Annual Return)".
 *
 * NOT STATED, on purpose. No late fee amount and no interest rate appear
 * anywhere in this article. Both are real and both matter, but neither could be
 * read from an official source on 16 Dec 2026, and a figure taken from a
 * secondary site is exactly what master rule 13 forbids. The article names the
 * consequence without pricing it. Add the figures only against the CGST Act and
 * the current notifications. The same goes for the composition rates, which is
 * why the composition section here describes the cycle and not the percentage.
 */
export const gstReturnsAfterRegistration: Article = {
  slug: "gst-returns-after-registration-india",
  title: "GST Returns After Registration: What You Have to File, and When",
  metaTitle: "GST Returns After Registration: GSTR-1 and GSTR-3B",
  metaDescription:
    "What filing GST actually involves after you register: GSTR-1 and GSTR-3B, the QRMP quarterly option, nil returns in months with no sales, and what lapses cost.",
  excerpt:
    "A GSTIN is not a document you file away. From the date it is granted, returns are due every month or every quarter, including in periods with no sales at all. Here is the cycle, in order, and the decision to make before you register.",
  category: "Business Registration",
  published: "2026-12-16",
  updated: "2026-12-16",
  readMinutes: 9,
  primaryKeyword: "GST returns after registration",
  secondaryKeywords: [
    "GSTR-1 and GSTR-3B difference",
    "nil GST return",
    "QRMP scheme",
    "GST return due dates",
  ],
  searchIntent:
    "Informational. A newly registered business, or one about to register, working out what it will have to file every month and who is going to do it.",
  author: GROUP_AUTHOR,
  image: "gst-returns",
  covers: [
    "What GSTR-1 and GSTR-3B each report, and why there are two returns rather than one",
    "The due dates for monthly filers and for quarterly filers under QRMP",
    "Why a return is still due in a month with no sales, and how a nil return works",
    "What the composition cycle looks like instead, with CMP-08 and the annual GSTR-4",
    "The decision to make before you register: who is going to file these",
  ],
  keyTakeaway: {
    heading: "The short answer: what does a registered business file?",
    body: "A regular GST taxpayer files two returns for each tax period: **GSTR-1**, which reports what you sold, and **GSTR-3B**, a summary return on which the tax is actually paid. Monthly filers file GSTR-3B by the **20th of the following month**. Businesses with aggregate turnover up to **Rs 5 crore** may instead file quarterly under the **QRMP** scheme, paying tax monthly by challan. Returns are due for every period, including periods with no sales.",
    points: [
      "A nil return still has to be filed. Nothing to report is not the same as nothing to do.",
      "Composition taxpayers follow a different cycle: a quarterly statement in CMP-08 and one annual return in GSTR-4.",
      "Raulji Group does not file GST returns. Decide who will before the first one falls due.",
    ],
  },
  body: [
    {
      kind: "p",
      text: "Most businesses treat GST registration as the finish line. It is the starting line. The date on your registration certificate is the date your filing obligation begins, and it begins whether or not you have issued a single invoice. This guide sets out what is actually due, in what order, and the one decision worth making before you apply rather than after.",
    },

    { kind: "h2", id: "two-returns", text: "Why are there two returns, GSTR-1 and GSTR-3B?" },
    {
      kind: "answer",
      text: "Because they do different jobs. **GSTR-1** is a statement of your outward supplies: invoice by invoice, it tells the department and your customers what you sold. **GSTR-3B** is a summary return on which you declare your liability for the period, set input tax credit against it, and pay. GSTR-1 is what your customer's credit depends on; GSTR-3B is what your payment depends on.",
    },
    {
      kind: "p",
      text: "The practical consequence of the split catches people out. Your buyer cannot claim input tax credit on your invoice until it appears in your GSTR-1 and reaches their statement. So a registered business customer is not only asking you for a GSTIN when they onboard you, they are relying on you to keep filing. Late GSTR-1 filing is a commercial problem with your customers before it is ever a problem with the department.",
    },
    {
      kind: "table",
      caption: "What each return does",
      columns: ["Return", "What it reports", "What depends on it"],
      rows: [
        [
          "GSTR-1",
          "Outward supplies, invoice by invoice, with the recipient's GSTIN where they are registered",
          "Your customer's input tax credit",
        ],
        [
          "GSTR-3B",
          "A summary of liability for the period, credit claimed against it, and the tax paid",
          "Whether the tax is actually paid for that period",
        ],
      ],
      rowHeader: true,
    },

    { kind: "h2", id: "due-dates", text: "When are GST returns due?" },
    {
      kind: "answer",
      text: "For a monthly filer, Form GSTR-3B is due on the **20th day of the month following** the tax period. For a quarterly filer under QRMP, it is due on the **22nd or the 24th** of the month following the quarter, depending on the State or Union Territory the registration belongs to. Quarterly GSTR-1 is due on the **13th** of the month following the quarter.",
    },
    {
      kind: "p",
      text: "Gujarat businesses filing quarterly fall in one of those two staggered groups rather than choosing between them, so check which date applies to your registration rather than assuming the later one. The staggering exists to spread portal load, not to give anyone an extension.",
    },
    {
      kind: "note",
      title: "Dates move, occasionally",
      text: "Due dates are set by notification and the government extends them from time to time, usually around a portal problem or a disaster notification. Work to the statutory date and treat any extension as a bonus you heard about officially, not as something to plan around.",
    },

    { kind: "h2", id: "qrmp", text: "Should you file quarterly under QRMP?" },
    {
      kind: "answer",
      text: "QRMP is open to taxpayers whose aggregate turnover is up to **Rs 5 crore**. It reduces the number of returns from twelve GSTR-3Bs a year to four, but it does not reduce how often you pay: tax for the first two months of each quarter is deposited by challan in **Form GST PMT-06 by the 25th** of the following month.",
    },
    {
      kind: "list",
      items: [
        "**It is a filing convenience, not a payment holiday.** Four returns, but still monthly money.",
        "**Your customers may feel it.** Under quarterly filing your invoices reach your buyer's statement less often unless you use the invoice furnishing facility for the first two months of the quarter. A buyer waiting on credit will notice.",
        "**It suits a business with steady, mostly retail or unregistered customers**, and suits a B2B supplier with credit-sensitive buyers much less.",
      ],
    },
    {
      kind: "example",
      title: "Where quarterly filing backfires",
      text: "A Rajkot component supplier moved to quarterly filing to cut paperwork, then spent the next quarter answering a buyer's accounts department about credit that had not appeared against their purchases. The filing was not late. It was simply quarterly, and the buyer's reconciliation was monthly. They moved back.",
    },

    { kind: "h2", id: "nil", text: "Do you have to file a return in a month with no sales?" },
    {
      kind: "answer",
      text: "Yes. A return is due for every tax period, and where there are no transactions and no liability to report or pay, it is filed as a **nil return**. The portal does not accept a nil return where there is system-calculated interest outstanding for that period, which is usually a sign that an earlier period was paid late.",
    },
    {
      kind: "p",
      text: "This is the single most expensive misunderstanding in this subject, and it is almost always made by businesses that registered voluntarily or registered early. A business that applied for a GSTIN because a customer asked for one, then did not trade for eight months, has eight returns outstanding, not none. The obligation attaches to the registration, not to the activity.",
    },
    {
      kind: "warning",
      title: "What lapsed filing actually costs",
      text: "A late fee accrues for each day of delay, at a lower daily rate for a nil return than for one with liability, and interest runs on any tax paid late. Beyond the money, continued non-filing leads to the registration being suspended and then cancelled by the officer, and a cancelled registration has to be revoked or applied for again before you can invoice with GST. We have deliberately not published the current late fee or interest rate here: both are set by notification and change, so confirm them on the portal or with a GST practitioner for your periods rather than relying on a figure in an article.",
    },

    { kind: "h2", id: "composition", text: "What does the composition cycle look like instead?" },
    {
      kind: "answer",
      text: "A composition taxpayer does not file GSTR-1 and GSTR-3B. It pays tax and furnishes a statement every quarter in **Form GST CMP-08**, and files one annual return in **Form GSTR-4**, due on the 30th of the month following the end of the financial year. Every CMP-08 for the year has to be filed before GSTR-4 can be, because GSTR-4 draws its self-assessed liability from them.",
    },
    {
      kind: "p",
      text: "Composition reduces the filing load substantially, which is why small traders ask about it. It costs you the ability to claim input tax credit and the ability to charge GST on your invoices, and a composition taxpayer cannot make inter-state outward supplies of goods at all. The rate of composition levy differs by the kind of business and is set by notification, so confirm the current rate for your activity before opting in rather than taking a number from a comparison article.",
    },
    {
      kind: "links",
      title: "Before you get here",
      items: [
        {
          href: "/blog/gst-registration-gujarat-guide/",
          label: "GST registration in Gujarat",
          blurb: "Whether you have to register at all, the thresholds, the documents and the application.",
        },
        {
          href: "/services/gst-registration/",
          label: "GST registration, amendment and cancellation",
          blurb: "What Raulji Group handles, what it does not, and what the application costs.",
        },
      ],
    },

    { kind: "h2", id: "records", text: "What do you need in place to file at all?" },
    {
      kind: "checklist",
      title: "The practical minimum, from the first month",
      items: [
        "Tax invoices in the correct form, carrying your GSTIN, the customer's GSTIN where they are registered, and HSN or SAC codes",
        "A sales record that can be reported invoice by invoice, not just a monthly total",
        "Purchase records with supplier GSTINs, so input tax credit can be matched rather than estimated",
        "Access to the GST portal, with the authorised signatory's mobile and email reachable, because that is where notices arrive",
        "A decision, in writing, on who files: you, an in-house accountant, or a practitioner on a monthly engagement",
      ],
    },
    {
      kind: "p",
      text: "The last item is the one businesses skip. Registration is a one-off piece of work and returns are a recurring one, and they are often done by different people. A proprietor who files their own nil returns while turnover is small needs a different arrangement once there are purchases to match and credit to claim.",
    },

    { kind: "h2", id: "who-files", text: "Does Raulji Group file GST returns?" },
    {
      kind: "answer",
      text: "No. We prepare and file GST registrations, amendments and cancellations, which are one-time applications. GSTR-1 and GSTR-3B are a recurring monthly or quarterly obligation and we do not take them on, which is why we tell you about them before you register rather than after.",
    },
    {
      kind: "p",
      text: "If you are registering with us, settle the returns question in the same conversation. For many small businesses the honest answer is that registration is not required yet, and the right advice is to wait until the threshold or a customer actually requires it rather than carry twelve returns a year for nothing. Where it is required, a practitioner or chartered accountant on a monthly engagement is the usual arrangement, and it is worth agreeing the fee for that before the GSTIN is granted.",
    },
  ],
  faqs: [
    {
      q: "What is the difference between GSTR-1 and GSTR-3B?",
      a: "GSTR-1 reports your outward supplies invoice by invoice, and it is what allows your registered customers to claim input tax credit. GSTR-3B is a summary return for the period on which you declare your liability, set credit against it and pay the tax. Both are filed by a regular taxpayer for each tax period.",
    },
    {
      q: "What is the due date for GSTR-3B?",
      a: "For a monthly filer it is the 20th day of the month following the tax period. For a quarterly filer under the QRMP scheme it is the 22nd or 24th day of the month following the quarter, depending on which State or Union Territory group the registration falls in. Due dates are set by notification and are occasionally extended.",
    },
    {
      q: "Do I have to file a GST return if I had no sales?",
      a: "Yes. A return is due for every tax period, and with no transactions and no liability it is filed as a nil return. The portal will not accept a nil return where system-calculated interest is outstanding for that period. Businesses that registered voluntarily and then did not trade are the ones most often caught out by this.",
    },
    {
      q: "Who can file quarterly under QRMP?",
      a: "Taxpayers with aggregate turnover up to Rs 5 crore. It reduces GSTR-3B from twelve filings a year to four, but tax for the first two months of each quarter still has to be deposited by challan in Form GST PMT-06 by the 25th of the following month, so the payment cycle stays monthly.",
    },
    {
      q: "What happens if I stop filing GST returns?",
      a: "A late fee accrues per day of delay, with a lower daily rate for a nil return, and interest runs on tax paid late. Continued non-filing leads to the registration being suspended and then cancelled by the proper officer, after which you cannot issue tax invoices until it is revoked or you register again. If a registration is genuinely no longer needed, cancel it properly rather than abandoning it.",
    },
    {
      q: "What returns does a composition taxpayer file?",
      a: "Not GSTR-1 and GSTR-3B. A composition taxpayer pays tax and furnishes a quarterly statement in Form GST CMP-08, and files one annual return in Form GSTR-4, due on the 30th of the month following the financial year. All of the year's CMP-08 statements must be filed before GSTR-4, because it draws its liability figures from them.",
    },
    {
      q: "Does Raulji Group file GST returns for clients?",
      a: "No. We handle GST registration, amendment and cancellation, which are one-time applications. Returns are a recurring obligation and we do not take them on. We will tell you what the cycle will be before you register, so you can arrange for it rather than discover it.",
    },
    {
      q: "Can I cancel my GST registration to stop the returns?",
      a: "If the registration is genuinely not required, yes, and cancelling properly is far better than simply stopping. Cancellation is applied for in Form GST REG-16, returns for earlier periods still have to be filed, and a final return is due after cancellation. What you cannot do is stop filing and assume the obligation lapses with the activity.",
    },
  ],
  related: [
    "gst-registration-gujarat-guide",
    "gst-ecommerce-marketplace-sellers-gujarat",
    "after-company-incorporation-compliance-checklist",
  ],
  services: [
    {
      href: "/services/gst-registration/",
      label: "GST registration",
      blurb: "The application prepared and filed, plus amendment and cancellation of an existing registration.",
    },
    {
      href: "/services/business-consulting/",
      label: "Business consulting",
      blurb: "Whether registration is required at all yet, and what the obligations will cost you once it is.",
    },
    {
      href: "/services/proprietorship-registration/",
      label: "Proprietorship registration",
      blurb: "Udyam, GST where it applies, and shops and establishment registration, set up together.",
    },
  ],
  sources: [
    {
      label: "GST portal user manual: FAQs on Form GSTR-3B",
      url: "https://tutorial.gst.gov.in/userguide/returns/GSTR3B.htm",
      supports:
        "GSTR-3B is a summary return filed by all normal and casual taxpayers; the monthly due date of the 20th and the quarterly dates of the 22nd and 24th by State or UT; and that a nil return may be filed where there are no transactions and no liability, but not where system-calculated interest is present.",
    },
    {
      label: "GST portal: Advisory on the Quarterly Return with Monthly Payment scheme",
      url: "https://tutorial.gst.gov.in/offlineutilities/returns/QRMP_Advisory.pdf",
      supports:
        "QRMP eligibility at aggregate turnover up to Rs 5 crore, quarterly GSTR-1 due on the 13th of the month after the quarter, and monthly payment in Form GST PMT-06 by the 25th.",
    },
    {
      label: "GST portal user manual: FAQs on Form GSTR-4 (Annual Return)",
      url: "https://tutorial.gst.gov.in/userguide/returns/faq_GSTR4annual.htm",
      supports:
        "GSTR-4 is an annual return for composition taxpayers, due on the 30th of the month succeeding the financial year, and requires every CMP-08 for the year to be filed first.",
    },
    {
      label: "GST portal: opt for the composition levy",
      url: "https://tutorial.gst.gov.in/userguide/registration/Composition_Scheme.htm",
      supports:
        "That the composition option is exercised in Form GST CMP-02 and is refused where the previous year's annual aggregate turnover across the PAN exceeds the threshold.",
    },
  ],
  disclaimer:
    "This article describes the return cycle and the due dates as published by the GST portal and checked on 16 December 2026. It deliberately states no late fee amount, interest rate or composition rate, because those are set by notification and change; confirm the current figures for your periods before relying on them. It is not tax advice for your business.",
  cta: {
    title: "Registering for GST, and working out what follows?",
    body: "Tell us what you supply and to whom. We will say whether registration applies yet, file it where it does, and set out the return cycle you will be taking on before you commit to it.",
  },
};
