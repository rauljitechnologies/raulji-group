import type { Article } from "../types";
import { GROUP_AUTHOR } from "../authors";

/**
 * GST for e-commerce and marketplace sellers in Gujarat.
 *
 * Written on 2026-12-16 alongside the GST service page. The topic is separate
 * from the GST registration guide rather than a slice of it: a marketplace
 * seller's answer turns on section 24 and the conditions in Notification
 * 34/2023-Central Tax, not on the turnover threshold that governs everyone
 * else, and getting that wrong is what makes a seller taxable from their first
 * order. It is also a genuinely local subject for this site, because Surat and
 * Ahmedabad hold most of the state's marketplace sellers, and it links to both
 * of those city GST pages.
 *
 * Factual basis. Everything here is either carried over from
 * lib/blog/articles/gst-registration-gujarat.ts, verified against CBIC and the
 * GST portal on 23 Oct 2026, or was checked again on 16 Dec 2026:
 *  - Section 24 requires registration irrespective of turnover, and
 *    Notification 34/2023-Central Tax allows a seller below the threshold to
 *    supply goods within the state through an e-commerce operator without
 *    registering, on conditions including making no inter-state supplies.
 *  - Notification 10/2017-Integrated Tax exempts inter-state suppliers of
 *    services from compulsory registration until the threshold is crossed,
 *    which is why a services seller and a goods seller get different answers.
 *  - Gujarat's Rs 40 lakh goods-only threshold is Notification 10/2019-Central
 *    Tax; aggregate turnover is section 2(6) and includes exempt supplies and
 *    exports.
 *  - Registration is state-wise, and a composition taxpayer cannot supply
 *    through an e-commerce operator required to collect tax at source under
 *    section 52: GST portal, "opt for the composition levy", checked
 *    16 Dec 2026.
 *
 * NOT STATED, on purpose. The TCS rate under section 52 is not given anywhere
 * in this article. It has been changed by notification and no official source
 * for the current rate was read on 16 Dec 2026, so the article explains what
 * TCS does and where it lands without pricing it (master rule 13). The same
 * applies to late fees and to the composition rates. Do not add any of them
 * from a secondary site.
 */
export const gstEcommerceSellers: Article = {
  slug: "gst-ecommerce-marketplace-sellers-gujarat",
  title: "GST for E-commerce Sellers in Gujarat: When You Must Register",
  metaTitle: "GST for E-commerce and Marketplace Sellers in Gujarat",
  metaDescription:
    "Selling on Amazon, Flipkart or Meesho from Gujarat: when GST registration is compulsory from your first order, the within-state relaxation and TCS.",
  excerpt:
    "Marketplace sellers are the one group for whom the turnover threshold often does not apply at all. Whether you need a GSTIN before your first order depends on what you sell and where the buyer is, not on how much you sell.",
  category: "Gujarat Business",
  published: "2026-12-16",
  updated: "2026-12-16",
  readMinutes: 9,
  primaryKeyword: "GST for e-commerce sellers",
  secondaryKeywords: [
    "GST registration for Amazon sellers",
    "marketplace seller GST Gujarat",
    "TCS under section 52",
    "e-commerce GST threshold",
  ],
  searchIntent:
    "Informational with commercial intent. Someone in Gujarat about to list on a marketplace, or already listed, checking whether they need a GSTIN and what it commits them to.",
  author: GROUP_AUTHOR,
  image: "gst-ecommerce",
  covers: [
    "Why the Rs 40 lakh and Rs 20 lakh thresholds often do not protect a marketplace seller",
    "The within-state relaxation for goods, and the conditions attached to it",
    "Why selling services through a platform is treated differently from selling goods",
    "What tax collected at source by the platform is, and where it shows up for you",
    "What changes when you store stock in another state, including through a fulfilment centre",
  ],
  keyTakeaway: {
    heading: "The short answer: do marketplace sellers need GST registration?",
    body: "If you send **goods to a buyer in another state**, registration is compulsory from the first such sale under section 24, whatever your turnover. If you sell goods **only within Gujarat** through a marketplace, Notification 34/2023-Central Tax lets you stay unregistered below the threshold, but only on conditions, one of which is that you make no inter-state supplies at all. Most marketplace listings are visible nationally, which is why most marketplace sellers end up registered.",
    points: [
      "Services sold through a platform follow a different rule from goods, and the threshold does protect them until Rs 20 lakh.",
      "Storing stock in a fulfilment centre in another state generally means a registration in that state too.",
      "A composition taxpayer cannot supply through an operator required to collect tax at source.",
    ],
  },
  body: [
    {
      kind: "p",
      text: "Selling through Amazon, Flipkart, Meesho or a similar platform changes the GST question rather than adding to it. The turnover thresholds that govern an ordinary shop are often irrelevant here, because the thing that triggers registration is usually the destination of the order rather than the size of the business. This guide takes the question in the order it actually arises for a seller in Gujarat.",
    },

    { kind: "h2", id: "threshold", text: "Does the turnover threshold apply to a marketplace seller?" },
    {
      kind: "answer",
      text: "Often not. Gujarat applies a **Rs 40 lakh** aggregate turnover threshold to businesses supplying only goods and **Rs 20 lakh** where any services are supplied, but section 24 of the CGST Act requires registration irrespective of turnover in a list of cases, and two of them routinely catch marketplace sellers: making an inter-state supply of goods, and supplying through an e-commerce operator.",
    },
    {
      kind: "p",
      text: "So the first question is not how much you sell. It is whether anything in section 24 applies to you at all, because if it does, the threshold stops being relevant. A seller with four orders in a month, one of them to Pune, is in exactly the same position as a seller with four hundred.",
    },
    {
      kind: "note",
      title: "Aggregate turnover, if you do get to count it",
      text: "Aggregate turnover under section 2(6) is counted across India under one PAN and includes exempt supplies and exports, not just taxable sales. Sellers who also do some job work, take commission, or earn platform-adjacent income often find they are measured against Rs 20 lakh rather than Rs 40 lakh, because the business is no longer supplying exclusively goods.",
    },

    { kind: "h2", id: "within-state", text: "What is the relaxation for sellers who supply only within Gujarat?" },
    {
      kind: "answer",
      text: "Since 1 October 2023, Notification 34/2023-Central Tax allows a person below the turnover threshold to supply **goods within the state** through an e-commerce operator without registering. It is conditional, and the conditions matter more than the relaxation: among them, the person must not make any inter-state supply, and must hold a PAN and declare their place of business on the portal.",
    },
    {
      kind: "warning",
      title: "The condition that usually fails",
      text: "A marketplace listing is generally visible to buyers across India, and a single order shipped outside Gujarat puts you outside this relaxation. You cannot use it and also accept out-of-state orders. Before relying on it, check what the platform actually allows you to restrict, and read the current notification rather than a summary of it, because the conditions are what the exemption turns on.",
    },
    {
      kind: "p",
      text: "In practice this relaxation suits a seller whose fulfilment is genuinely local: a Surat trader supplying only within Gujarat through a hyperlocal platform, for example. It rarely suits anyone listing nationally on a large marketplace, and a seller who assumes it applies and is wrong owes tax, interest and penalty on supplies already made.",
    },

    { kind: "h2", id: "goods-vs-services", text: "Why are services treated differently from goods?" },
    {
      kind: "answer",
      text: "Because the compulsory-registration rules draw the line there. An inter-state supply of **goods** requires registration from the first such sale. For **services**, Notification 10/2017-Integrated Tax exempts a person making inter-state supplies of services from compulsory registration until aggregate turnover crosses Rs 20 lakh.",
    },
    {
      kind: "table",
      caption: "Selling through a platform, from Gujarat",
      columns: ["What you supply, and where", "Registration position"],
      rows: [
        ["Goods to a buyer in another state", "Compulsory from the first such supply, whatever the turnover"],
        [
          "Goods within Gujarat only, through a marketplace",
          "Exempt below the threshold under Notification 34/2023-Central Tax, on its conditions",
        ],
        [
          "Services to clients in other states",
          "Threshold applies: registration once aggregate turnover crosses Rs 20 lakh",
        ],
        ["Both goods and services", "Measured at Rs 20 lakh, and the goods position governs inter-state sales"],
      ],
      rowHeader: true,
    },
    {
      kind: "p",
      text: "This is why a freelance designer taking work through a platform and a seller shipping phone cases through one get different answers to what looks like the same question. The platform is not what decides it. What you supply, and where the buyer is, decides it.",
    },

    { kind: "h2", id: "tcs", text: "What is tax collected at source, and does it affect you?" },
    {
      kind: "answer",
      text: "An e-commerce operator is required to collect tax at source on the net value of taxable supplies made through it, under section 52 of the CGST Act. It is collected from your payout by the platform, paid to the government against your GSTIN, and appears for you as a credit you can use. It is not an extra tax on the sale; it is part of your own tax, collected earlier and by someone else.",
    },
    {
      kind: "list",
      items: [
        "**It presupposes a GSTIN.** TCS is credited against your registration, which is part of why platforms ask for one at onboarding.",
        "**It has to be reconciled.** What the operator reports and what your own records say should agree; where they do not, the difference is usually returns, cancellations or a payout cycle crossing a month end.",
        "**It is not the whole liability.** The tax on the supply is still yours to declare and pay; TCS reduces what is left to pay, it does not settle it.",
      ],
    },
    {
      kind: "note",
      title: "No rate is given here on purpose",
      text: "The TCS rate under section 52 has been changed by notification, and we would rather state the mechanism correctly than a percentage that may be out of date. Confirm the current rate on the GST portal or with a practitioner before you model your margins on it.",
    },

    { kind: "h2", id: "warehouse", text: "What changes if your stock sits in another state?" },
    {
      kind: "answer",
      text: "GST registration is state-wise. If you hold stock at a fulfilment centre or warehouse in another state and supplies are made from there, that generally requires its own registration in that state under the same PAN. One GSTIN does not cover the country.",
    },
    {
      kind: "p",
      text: "This is the point at which marketplace selling stops being a small administrative matter. A seller who moves to a platform's fulfilment programme and lets stock be distributed to warehouses in three states is looking at a registration, and therefore a return cycle, in each of them. Ask the platform where your inventory will actually be held before you enrol, because the answer determines how many registrations you are taking on.",
    },
    {
      kind: "example",
      title: "A common Ahmedabad sequence",
      text: "A seller in Ahmedabad starts by shipping their own parcels from a godown in Narol, registered once in Gujarat. Sales grow, they join the platform's fulfilment programme for faster delivery, and stock is moved to warehouses outside the state. The commercial decision was about delivery speed. The compliance consequence was additional state registrations, each with its own monthly filings.",
    },
    {
      kind: "links",
      title: "Where to go next",
      items: [
        {
          href: "/services/gst-registration/",
          label: "GST registration, amendment and cancellation",
          blurb: "What the application needs, what it costs, and what we do and do not handle.",
        },
        {
          href: "/blog/gst-returns-after-registration-india/",
          label: "GST returns after registration",
          blurb: "The filing cycle a GSTIN commits you to, including in months with no sales.",
        },
        {
          href: "/ahmedabad/gst-registration/",
          label: "GST registration in Ahmedabad",
          blurb: "Written for the city with the state's largest concentration of marketplace sellers.",
        },
      ],
    },

    { kind: "h2", id: "composition", text: "Can a marketplace seller use the composition scheme?" },
    {
      kind: "answer",
      text: "Generally no, where the platform is required to collect tax at source. The GST portal lists supplies made through an e-commerce operator required to collect tax under section 52 among the cases in which the composition option cannot be exercised, alongside inter-state outward supplies of goods.",
    },
    {
      kind: "p",
      text: "That rules out the arrangement sellers most often ask for, which is composition's lower filing load combined with marketplace reach. If the filing load is the real concern, the quarterly route for regular taxpayers is the thing to look at instead, and the trade-off there is how often your invoices reach a registered buyer's credit statement.",
    },

    { kind: "h2", id: "before", text: "What to settle before your first listing goes live" },
    {
      kind: "checklist",
      title: "Worth deciding in this order",
      items: [
        "Whether you will accept orders outside Gujarat. This single answer usually settles whether registration is compulsory",
        "Whether what you sell is goods, services, or both, because the inter-state rules differ",
        "Where stock will be held, including under any fulfilment programme, and therefore how many states you need registration in",
        "The entity the registration will be in: a proprietorship registers on the proprietor's own PAN, a company or LLP on its own",
        "Who will file the returns the registration commits you to, and what that will cost each month",
        "Whether the premises proof you hold matches the address you will declare, which is where most applications are queried",
      ],
    },
    {
      kind: "p",
      text: "Raulji Group prepares and files the registration, and handles amendments when your address, stock locations or business details change. We do not file monthly GST returns, and for a marketplace seller those are the recurring part, so agree who is handling them before the first one is due.",
    },
  ],
  faqs: [
    {
      q: "Do I need GST registration to sell on Amazon or Flipkart from Gujarat?",
      a: "If you send goods to buyers in other states, yes, from the first such sale, under section 24 and regardless of turnover. If you sell goods only within Gujarat through a marketplace, Notification 34/2023-Central Tax allows you to stay unregistered below the threshold on conditions, including making no inter-state supplies at all. Most national listings cannot satisfy that condition.",
    },
    {
      q: "Is there a turnover limit for e-commerce sellers?",
      a: "There is a limit, but for most marketplace sellers it is beside the point. Gujarat's limits are Rs 40 lakh for a business supplying only goods and Rs 20 lakh where services are supplied, and they only help you if nothing in section 24 requires registration regardless. An inter-state supply of goods is the case that most often applies.",
    },
    {
      q: "I sell services through a platform, not goods. Is my position different?",
      a: "Yes. Notification 10/2017-Integrated Tax exempts a person making inter-state supplies of services from compulsory registration until aggregate turnover crosses Rs 20 lakh, so the threshold does protect a services seller in a way it does not protect a goods seller. If you supply both, the goods position governs your inter-state sales.",
    },
    {
      q: "What is TCS on e-commerce sales?",
      a: "Tax collected at source under section 52. The operator collects it on the net value of taxable supplies made through the platform and pays it against your GSTIN, where it becomes a credit for you. It is part of your own tax collected earlier, not an additional charge, and it has to be reconciled against your records, where returns and payout timing usually explain any difference.",
    },
    {
      q: "Do I need a separate GST registration for each state my stock is stored in?",
      a: "Generally yes. Registration is state-wise, and supplies made from a fulfilment centre or warehouse in another state usually require a registration in that state under the same PAN. Find out where a platform will hold your inventory before enrolling in its fulfilment programme, because each state brings its own registration and its own return cycle.",
    },
    {
      q: "Can I opt for the composition scheme as a marketplace seller?",
      a: "Generally not. The GST portal lists supplies made through an e-commerce operator required to collect tax at source under section 52 among the cases where the composition option cannot be exercised, and a composition taxpayer cannot make inter-state outward supplies of goods either. The quarterly filing route for regular taxpayers is the alternative worth looking at.",
    },
    {
      q: "Can I register for GST at my home address as an online seller?",
      a: "Yes, if business is actually carried on from there, and many small sellers do. Upload the proof that matches how the premises are held, such as an electricity bill for owned premises or a consent letter from the owner with a document showing their ownership. The address may be physically verified, so it should be one where the business can be found.",
    },
    {
      q: "What happens if I sold on a marketplace without registering when I should have?",
      a: "Supplying without registration where registration was required attracts tax, interest and penalty on the supplies already made, and the exposure grows with every order. It is better to establish the position and regularise it than to keep selling while the question is open. Confirm your specific facts with a GST practitioner rather than assuming either way.",
    },
  ],
  related: [
    "gst-registration-gujarat-guide",
    "gst-returns-after-registration-india",
    "starting-business-gujarat-registration-guide",
  ],
  services: [
    {
      href: "/services/gst-registration/",
      label: "GST registration",
      blurb: "The application prepared and filed, including the premises proof that most sellers are queried on.",
    },
    {
      href: "/services/proprietorship-registration/",
      label: "Proprietorship registration",
      blurb: "The usual entity for a first-time online seller: Udyam, GST where it applies and a shop registration.",
    },
    {
      href: "/gujarat/",
      label: "Business registration across Gujarat",
      blurb: "City pages for the main markets, including the two that hold most of the state's online sellers.",
    },
  ],
  sources: [
    {
      label: "CBIC GST acts, rules and notifications",
      url: "https://cbic-gst.gov.in/gst-acts.html",
      supports:
        "CGST Act sections 2(6), 22, 24 and 52; Notification 34/2023-Central Tax for the within-state relaxation for goods sold through an e-commerce operator; Notification 10/2017-Integrated Tax for inter-state supplies of services; Notification 10/2019-Central Tax for Gujarat's Rs 40 lakh goods-only threshold.",
    },
    {
      label: "GST portal: opt for the composition levy",
      url: "https://tutorial.gst.gov.in/userguide/registration/Composition_Scheme.htm",
      supports:
        "That the composition option cannot be exercised by a person making inter-state outward supplies of goods or supplying through an e-commerce operator required to collect tax at source under section 52.",
    },
    {
      label: "GST portal, Goods and Services Tax Network",
      url: "https://www.gst.gov.in/",
      supports: "Where registration is applied for, and that applying is free.",
    },
  ],
  disclaimer:
    "This article explains the position as checked on 16 December 2026. The relaxation for within-state marketplace sales turns entirely on the conditions in the current notification, and the TCS rate is set by notification and is deliberately not stated here. Confirm your own position with a GST practitioner before relying on any exemption.",
  cta: {
    title: "About to list, or already selling online?",
    body: "Tell us what you sell, where your buyers are and where stock is held. We will say which registrations you actually need and file them, and tell you plainly what the monthly obligation will be.",
  },
};
