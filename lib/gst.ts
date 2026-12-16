/**
 * GST registration, amendment and cancellation: the content behind
 * /services/gst-registration/ and the five city GST pages.
 *
 * WHY THIS FILE EXISTS AT ALL. Master rule 15 recorded, on 2026-09-16, that
 * GST/DIN/MCA was not a Raulji Group service, and /services/gst-din-mca/ was
 * redirected away on that instruction. The client reversed that for GST on
 * 2026-12-16: clients asking for a GST certificate should reach a page of ours
 * and contact us. Rule 15 and rule 17 in CLAUDE.md carry the dated note; this
 * file is the implementation of it. GST is a tax registration, not a business
 * structure, which is why it is a service of its own here and deliberately NOT
 * an entry in lib/services.ts: adding it there would put it into the four-
 * structure comparison, the structure diagrams and /compare/, where it does
 * not belong.
 *
 * SCOPE, as the client set it. One-time GST portal work only: new
 * registration, amendment of an existing registration, and cancellation.
 * Monthly and quarterly return filing is NOT offered and is said so in as many
 * words on the page, because a reader who assumes otherwise is the enquiry we
 * would have to turn away (master rule 8: do not invent services).
 *
 * FACTUAL BASIS. Everything stated here was checked on 16 Dec 2026 against the
 * GST portal's own user manuals and CBIC, or is carried over from
 * lib/blog/articles/gst-registration-gujarat.ts, which was verified the same
 * way on 23 Oct 2026:
 *
 *  - Thresholds, section 24 cases, aggregate turnover: CGST Act ss. 2(6), 22,
 *    24; Notification 10/2019-Central Tax for Gujarat's Rs 40 lakh goods-only
 *    limit; Notification 10/2017-Integrated Tax for inter-state services.
 *  - REG-01, TRN, ARN, Aadhaar authentication, documents by type of premises:
 *    GST portal user manual, "Apply for Registration (Normal Taxpayer)".
 *  - Seven working days / thirty days: Rule 9. Bank details within thirty days
 *    of grant: Rule 10A. Three working days for eligible small B2B suppliers:
 *    Rule 14A, inserted by Notification 18/2025-Central Tax.
 *  - Certificate in Form GST REG-06, downloaded from Services > User Services
 *    > View/Download Certificates, with Annexure A and B: GST portal manual,
 *    "View / Download Certificates". Display at the place of business: Rule 18.
 *  - Core versus non-core amendment fields, and that only core fields need an
 *    officer's approval: GST portal manuals, "Amendment of Core Fields" and
 *    "Non-Core Fields". Fifteen days from the change: s. 25(2) and Rule 19.
 *  - Cancellation in Form GST REG-16 within thirty days of the event, the
 *    stock and liability declaration, and the GSTIN moving to Suspended on
 *    filing: GST portal manual, "Cancellation of Registration".
 *
 * NOT STATED HERE, on purpose. The final return's deadline, the revocation
 * window and the penalty for supplying without registration are real
 * obligations, but no official source for them was read on 16 Dec 2026, so the
 * page names the obligation without a figure rather than publish a number
 * taken from a secondary site. Several such sites also describe a November
 * 2026 replacement of Rule 20 giving electronic cancellation without an
 * officer; that could not be confirmed against CBIC and is therefore absent.
 * Check both before adding either.
 *
 * Nothing here may acquire a client count, a success rate, an approval
 * guarantee or a claim of affiliation with the GST department (master rule 13).
 *
 * WHERE THE NIL GOVERNMENT FEE IS STATED. On the client's instruction of
 * 2026-12-16 the fee is displayed on its own: "Professional fee Rs 3,999 plus
 * GST", with no "government fee: nil" beside it. That line used to appear in
 * four places on the service page and again on each city page, which read as a
 * disclaimer attached to the price. It is not deleted from the site, because
 * master rule 12 requires the professional fee to be visibly distinguished from
 * government and third-party charges: it is stated once in GST_COSTS below,
 * which both the service page and the city pages render as a table, and once in
 * the FAQ. Do not remove it from either; a page showing a figure with no
 * breakdown anywhere would be the thing rule 12 forbids.
 */

import type { FAQ, Step, CostLine } from "./services";

/**
 * Raulji Group's own professional fee for a new GST registration, set by the
 * client on 2026-12-16, and exclusive of GST on our fee.
 *
 * One constant because the figure appears in the meta description, the cost
 * table, the at-a-glance panel, an FAQ answer and all five city pages. The
 * `plusGst` suffix is part of it: the fee must never be presented as a final
 * all-inclusive amount (master rule 12). The nil government fee that makes the
 * split legible is in GST_COSTS; see the note at the top of this file.
 */
export const GST_FEE = {
  amount: "₹3,999",
  /** Rendered after the amount wherever it appears. */
  plusGst: "plus GST",
  full: "₹3,999 plus GST",
} as const;

export const GST_PATH = "/services/gst-registration/";

export const GST_H1 = "GST Registration and GST Certificate";

export const GST_TITLE = "GST Registration & GST Certificate | Raulji Group";

export const GST_META_DESCRIPTION =
  `GST registration across India: who must register, the documents, the REG-01 process and your GST certificate. Professional fee ${GST_FEE.full}.`;

/**
 * The direct answer at the top of the page (service-page brief, section 17),
 * written to be quotable on its own by an answer engine.
 */
export const GST_QUICK_ANSWER =
  "GST registration is a tax registration under the Central Goods and Services Tax Act, 2017. A business applies on the GST portal in Form GST REG-01, and on approval the department issues a GSTIN and a registration certificate in Form GST REG-06, which is what people mean by a GST certificate. Registration is state-wise and applying is free; Gujarat registrations carry the state code 24. Raulji Group prepares and files the application, and handles later amendments and cancellation.";

/** One line, reused by the city pages and the Service schema. */
export const GST_DEFINITION =
  "GST registration is a tax registration that allows a business to collect GST, claim input tax credit and issue tax invoices. It is granted per state and evidenced by a GSTIN and a certificate in Form GST REG-06.";

export const GST_LAW = "Central Goods and Services Tax Act, 2017";

export const GST_AUTHORITY =
  "The proper officer under the GST department of the state or the Centre, through the GST portal";

/** Three or four facts a reader should leave with (brief section 20). */
export const GST_TAKEAWAYS = [
  "Gujarat applies a ₹40 lakh turnover threshold to businesses supplying only goods, and ₹20 lakh to any business that supplies services.",
  "Some businesses must register before their first sale whatever their turnover, most commonly anyone sending goods to another state.",
  "There is no government fee. Any amount charged is for professional help with the application.",
  "A GSTIN is a tax registration. It does not create a company, an LLP or a firm, and it does not limit the owner's liability.",
];

/** Which threshold applies, for the table on the page. */
export const GST_THRESHOLDS: { supplies: string; threshold: string }[] = [
  { supplies: "Goods only", threshold: "₹40 lakh aggregate turnover in a financial year" },
  { supplies: "Services only", threshold: "₹20 lakh" },
  { supplies: "Both goods and services", threshold: "₹20 lakh" },
  {
    supplies: "Any supply covered by section 24",
    threshold: "No threshold: register before the first such supply",
  },
];

/**
 * The section 24 cases a new business actually runs into. Not the full list,
 * which runs to twelve clauses, most of them about input service distributors
 * and tax deductors.
 */
export const GST_COMPULSORY = [
  {
    title: "Sending goods to another state",
    body: "A Gujarat business that sells goods to a customer in another state must register from the first such sale. Services are treated differently: a service provider may supply across state lines without registering until the ₹20 lakh threshold is crossed, under Notification 10/2017-Integrated Tax.",
  },
  {
    title: "Selling goods through a marketplace",
    body: "Supplying through an e-commerce operator generally requires registration. Since 1 October 2023, Notification 34/2023-Central Tax allows a seller below the threshold to supply goods within the state through a marketplace without registering, subject to conditions including making no inter-state supplies.",
  },
  {
    title: "Paying tax under reverse charge",
    body: "A business liable to pay GST on its own purchases under reverse charge must register for that purpose, whatever its sales are.",
  },
  {
    title: "Casual and non-resident taxable persons",
    body: "A business from another state taking a stall at an exhibition in Ahmedabad, or any temporary presence making taxable supplies in Gujarat, registers before supplying.",
  },
];

/** Who tends to come to us for this. Specific situations, not segments. */
export const GST_WHO_ITS_FOR = [
  {
    title: "A business that has crossed, or is about to cross, the threshold",
    body: "The threshold is tested on aggregate turnover across India under one PAN, and it includes exempt sales and exports. Businesses usually discover they are close to it later than they should, which is why the registration is often needed in a hurry.",
  },
  {
    title: "A business whose first order is from another state",
    body: "Sending goods outside Gujarat makes registration compulsory from that first consignment. There is no turnover shelter to fall back on, and supplying before registering is the expensive way to find that out.",
  },
  {
    title: "Anyone asked for a GST number by a customer or a bank",
    body: "Registered business customers often prefer suppliers who can pass on input tax credit, and banks accept a GST certificate as one proof that a proprietorship exists. Registering voluntarily is allowed; it brings every obligation with it, including returns in months with no sales.",
  },
  {
    title: "A newly registered company, LLP or firm",
    body: "Incorporation and GST registration are separate applications to separate authorities. Once a company or LLP has its PAN, the GST application can follow immediately, and for most new businesses it should.",
  },
  {
    title: "A business whose registration no longer matches reality",
    body: "A changed address, a new partner, an added godown or a changed trade name all have to be applied for as an amendment, within fifteen days of the change.",
  },
  {
    title: "A business that has stopped, or no longer needs the registration",
    body: "Cancellation is applied for, not achieved by simply stopping returns. An abandoned registration keeps generating return obligations and notices against the proprietor or the firm.",
  },
];

/** What the certificate actually is. This is the "GST certificate" intent. */
export const GST_CERTIFICATE = {
  what: "The GST certificate is Form GST REG-06. It is issued electronically when the application is approved, and there is no paper certificate: you download it from the GST portal under Services, then User Services, then View/Download Certificates. The first page carries the GSTIN, the legal and trade name, the address and the date of registration. Annexure A lists any additional places of business and Annexure B names the person in charge.",
  proves: [
    "That the business is registered to collect and pay GST in that state.",
    "One of the two proofs most banks ask for when a proprietorship opens a current account, alongside Udyam registration.",
    "The GSTIN that registered customers need on your invoices before they can claim input tax credit.",
  ],
  doesNotProve: [
    "It does not create a company, an LLP or a partnership firm, and it does not make the owner's liability limited.",
    "It does not replace Udyam registration, a shops and establishment registration, an FSSAI licence or any other approval your trade needs.",
    "It does not cover other states. A fixed place of business in another state needs its own registration under the same PAN.",
  ],
  display:
    "Rule 18 of the CGST Rules requires the certificate to be displayed at the principal place of business and at every additional place, with the GSTIN shown on the name board at the entry.",
};

export const GST_DOCUMENTS = [
  "PAN of the business: the proprietor's own PAN for a proprietorship, or the firm's, LLP's or company's PAN",
  "Aadhaar of the persons who will be authenticated, and a mobile number and email address for the authorised signatory",
  "Photograph of the proprietor, each partner or the directors, and of the authorised signatory",
  "Proof of constitution: the partnership deed, or the certificate of incorporation for an LLP or company. A proprietorship needs nothing further",
  "Proof of the principal place of business, which depends on how the premises are held",
  "A letter of authorisation or board resolution naming the authorised signatory, where the applicant is not a proprietor",
  "Bank account details, which may be added after registration but must be furnished within thirty days of it",
];

/** Premises proof, as the portal itself lists it. The most common rejection. */
export const GST_PREMISES_PROOF: { held: string; upload: string }[] = [
  {
    held: "Owned",
    upload:
      "One of: property tax receipt, municipal khata copy, electricity bill, or the ownership document",
  },
  {
    held: "Rented or leased",
    upload:
      "The rent or lease agreement, or a rent receipt with a no-objection certificate, together with one document from the owned list",
  },
  {
    held: "Used with the owner's consent",
    upload:
      "A consent letter from the owner, together with one document from the owned list showing their ownership",
  },
];

export const GST_PROCESS: Step[] = [
  {
    title: "We establish whether you have to register at all",
    body: "The first question is which threshold applies to your supplies and whether section 24 makes registration compulsory regardless. Where registration is not required, we say so. Registering when nothing requires it brings returns you then have to file every month.",
  },
  {
    title: "Part A: PAN, mobile and email verified",
    body: "The application starts on the GST portal with the legal name exactly as it reads on the PAN, the state, and OTP verification of the mobile and email. The portal issues a Temporary Reference Number.",
  },
  {
    title: "Part B: Form GST REG-01 prepared and filed",
    body: "Business details, promoters, the authorised signatory, the principal and any additional places of business, the goods and services with their HSN or SAC codes, and the documents. We prepare this and check the premises proof against the address before it goes in.",
  },
  {
    title: "Aadhaar authentication",
    body: "Authentication may complete by OTP, or the portal may require biometric authentication at a GST Suvidha Kendra with original documents. Gujarat was the first state where biometric authentication was introduced, under Rule 8(4A), so expect it to be asked for here.",
  },
  {
    title: "Submission and the ARN",
    body: "The application is signed with a digital signature, which is mandatory for companies and LLPs, or with EVC. The portal issues an Application Reference Number, and we track the application against it.",
  },
  {
    title: "Officer review, and any query answered",
    body: "Under Rule 9 the officer has seven working days to approve or to raise a query. Where a query is raised, we prepare and file the reply. If Aadhaar authentication was not completed, or physical verification of the premises is ordered, the period can extend to thirty days.",
  },
  {
    title: "GSTIN, certificate and the bank account",
    body: "On approval the GSTIN and the certificate in Form GST REG-06 become available on the portal, and we hand them over with an explanation of what begins from that date. Bank account details must then be furnished within thirty days: Rule 10A has registrations suspended where they are not.",
  },
];

export const GST_WE_HANDLE = [
  "Working out whether registration is required, and under which threshold or section 24 case",
  "Preparing and filing Form GST REG-01, including the HSN or SAC classification",
  "Checking the premises proof against the address before filing, which is where most applications come unstuck",
  "Guiding you through Aadhaar authentication, including a GST Suvidha Kendra appointment where biometric authentication is required",
  "Answering any query or notice raised on the application",
  "Handing over the GSTIN and the certificate in Form GST REG-06, and explaining the obligations that start from the date of registration",
  "Amendments to an existing registration, core and non-core",
  "Cancellation of a registration that is no longer needed, including the stock and liability declaration",
];

/**
 * The boundary. A GST page that implies ongoing filing when the firm does not
 * file returns is the enquiry we have to turn away, so it is stated plainly
 * rather than left to be inferred from the absence of a mention.
 */
export const GST_NOT_OUR_REMIT = [
  "We do not file monthly or quarterly GST returns. GSTR-1 and GSTR-3B are a recurring obligation that begins on the date of registration, and you should settle who will file them before the first one falls due.",
  "We are not a government department and have no affiliation with the GST department. We prepare and file the application; the decision on it rests with the proper officer.",
  "We do not advise on whether a particular supply is taxable, exempt or zero-rated, or at what rate. That is a question for a GST practitioner or a chartered accountant on your specific facts.",
  "We do not represent businesses in GST assessments, audits, appeals or departmental proceedings.",
];

/** Every component of the cost, including the ones we do not set. */
export const GST_COSTS: CostLine[] = [
  {
    item: "Raulji Group professional fee",
    setBy: "Raulji Group",
    detail: `${GST_FEE.full}, for a new registration. GST on our fee is charged at the applicable rate and is not included in that figure.`,
  },
  {
    item: "Government fee for the registration",
    setBy: "GST portal",
    detail: "Nil. Applying in Form GST REG-01 is free. Anyone quoting a government fee for it is quoting something else.",
  },
  {
    item: "Digital signature certificate",
    setBy: "Certifying authority",
    detail:
      "Only where one is needed. A company or LLP must sign with a DSC; a proprietorship or firm can use EVC instead. Priced by the certifying authority, not by us.",
  },
  {
    item: "Amendment or cancellation",
    setBy: "Raulji Group",
    detail:
      "Quoted on enquiry, because the work ranges from a non-core field updated in minutes to a core amendment that an officer will query. No government fee applies to either.",
  },
];

export const GST_TIMELINE = {
  ours: "The application is usually ready to file within one to two working days of receiving complete documents.",
  authority:
    "Rule 9 gives the officer seven working days to approve or raise a query, extending to thirty where Aadhaar authentication is not completed or the premises are physically verified. Applicants eligible under Rule 14A, whose monthly output tax on supplies to registered persons will not exceed ₹2.5 lakh, can be registered within three working days of Aadhaar authentication, subject to that rule's conditions.",
};

/** Amendments: what needs an officer and what does not. */
export const GST_AMENDMENT = {
  lead: "Changes to a registration are applied for in Form GST REG-14 within fifteen days of the change, under section 25(2) and Rule 19. The portal splits them in two, and the split decides how long it takes.",
  core: {
    heading: "Core fields, which an officer approves",
    items: [
      "The legal name of the business, where the PAN itself has not changed",
      "The address of the principal place of business",
      "An additional place of business, as long as it is not in another state",
      "Adding or removing partners, a karta, directors, trustees or the chief executive",
    ],
    note: "A change of trade name also triggers a fresh registration certificate. While a core amendment is pending you cannot file another one on the same field.",
  },
  nonCore: {
    heading: "Non-core fields, updated without an officer",
    items: [
      "Bank account details",
      "The authorised signatory's email address and mobile number",
      "Goods and services, and their HSN or SAC codes",
      "State-specific information and the authorised representative",
    ],
    note: "These update in the GST database on filing. No approval, no waiting.",
  },
  newState:
    "A place of business in another state is not an amendment at all. It is a separate registration in that state, under the same PAN.",
};

/** Cancellation, and what it does not switch off. */
export const GST_CANCELLATION = {
  lead: "A registration that is no longer needed is cancelled by applying in Form GST REG-16 on the portal, within thirty days of the event that makes it liable to be cancelled. Business discontinued, business transferred, a change of constitution, tax liability ceasing and the death of a sole proprietor are the usual grounds.",
  points: [
    "The application declares the stock held on the cancellation date and the tax payable on it, offset against the cash or credit ledger. For capital goods the amount is the higher of the credit taken and the tax on the transaction value.",
    "On filing, the GSTIN moves to Suspended. Non-core amendments can still be filed after that; core amendments cannot.",
    "Returns for periods before the suspension still have to be filed, and a final return is due after cancellation. Cancelling does not clear what was already owed.",
    "Simply stopping returns is not cancellation. The obligations and the late fees continue to accrue against the proprietor, the partners or the company.",
  ],
};

/** Mistakes that actually delay or sink applications. */
export const GST_MISTAKES: Step[] = [
  {
    title: "A legal name that does not match the PAN",
    body: "Exactly, including initials and spelling. The portal validates the name against the PAN database in Part A, so a mismatch stops the application before it starts.",
  },
  {
    title: "Premises proof that does not support the address",
    body: "A rent agreement with no ownership document behind it, a consent letter not signed by the person shown as owner, or a bill in a relative's name for an address entered differently. This is the most common reason for a query.",
  },
  {
    title: "Skipping Aadhaar authentication",
    body: "It moves the application towards physical verification of the premises and the thirty-day timeline instead of seven working days.",
  },
  {
    title: "Choosing the wrong constitution",
    body: "Applying as a proprietorship for a business that has a partnership deed, or as a firm for a business that was incorporated. The constitution decides which PAN and which documents the portal expects.",
  },
  {
    title: "Opting for composition without checking eligibility",
    body: "Composition is available up to ₹1.5 crore turnover for goods and ₹50 lakh for services, but a composition taxpayer cannot make inter-state supplies of goods or charge GST on invoices. For a business planning to sell outside Gujarat it is the wrong choice.",
  },
  {
    title: "Forgetting the bank account after approval",
    body: "Rule 10A requires the details within thirty days of the grant of registration, or before the first outward supply return if that comes sooner. The portal suspends registrations where they are not furnished.",
  },
];

/** What begins on the date of registration. Obligations, not features. */
export const GST_AFTER: Step[] = [
  {
    title: "Invoice correctly from day one",
    body: "Tax invoices carry your GSTIN, the customer's GSTIN where they are registered, HSN or SAC codes and the tax charged. The obligation starts from the date of registration, not from when you get round to it.",
  },
  {
    title: "File returns, including nil returns",
    body: "Most regular taxpayers file GSTR-1 for outward supplies and GSTR-3B for the tax payable, and they are due in periods with no sales as well. Businesses up to ₹5 crore of aggregate turnover can choose quarterly filing with monthly payment under QRMP. We do not file returns; agree who will before the first one is due.",
  },
  {
    title: "Display the certificate",
    body: "At the principal place of business and at each additional place, with the GSTIN on the name board at the entry (Rule 18).",
  },
  {
    title: "Keep the registration current",
    body: "A changed address, a new partner, an added location or a changed trade name is an amendment within fifteen days of the change.",
  },
];

export const GST_FAQS: FAQ[] = [
  {
    q: "What is a GST certificate?",
    a: "It is the registration certificate in Form GST REG-06, issued electronically when a GST registration is approved. It shows the GSTIN, the legal and trade name, the address and the date of registration, with annexures listing additional places of business and the person in charge. There is no paper certificate: it is downloaded from the GST portal under Services, User Services, View/Download Certificates.",
  },
  {
    q: "How much does GST registration cost at Raulji Group?",
    a: `Our professional fee for a new registration is ${GST_FEE.full}. There is no government fee for the application itself, so that fee is the cost of the work rather than a payment passed on to the department. A digital signature, where a company or LLP needs one, is priced by the certifying authority. Amendments and cancellations are quoted on enquiry.`,
  },
  {
    q: "Is there a government fee for GST registration?",
    a: "No. Applying on the GST portal in Form GST REG-01 is free. Any amount you pay is for professional help with the application, not a statutory charge.",
  },
  {
    q: "What is the GST registration limit in Gujarat?",
    a: "₹40 lakh of aggregate turnover in a financial year for a business supplying only goods, and ₹20 lakh for a business that supplies any services. Aggregate turnover is counted across India under one PAN and includes exempt supplies and exports. Some businesses must register whatever their turnover, most commonly anyone making inter-state supplies of goods.",
  },
  {
    q: "How long does GST registration take?",
    a: "Rule 9 of the CGST Rules gives the officer seven working days to approve the application or raise a query, extending to thirty days where Aadhaar authentication is not completed or the premises are physically verified. Applicants eligible under Rule 14A can be registered within three working days after Aadhaar authentication. We cannot promise an approval date, because the decision is not ours.",
  },
  {
    q: "Do you file GST returns as well?",
    a: "No. We handle registration, amendments and cancellation, which are one-time applications. GSTR-1 and GSTR-3B are a recurring monthly or quarterly obligation that starts on the date of registration, and we would rather tell you that before you register than leave you to discover it. Decide who will file them as part of getting registered.",
  },
  {
    q: "Can I register for GST at my home address?",
    a: "Yes, if the business is actually carried on from there. Upload the proof that matches how the home is held: an electricity bill or property tax receipt for owned premises, or a consent letter from the owner together with a document showing their ownership. The address may be physically verified, so it should be one where the business can be found.",
  },
  {
    q: "I have a company and an office in Gujarat and a godown in Maharashtra. How many registrations?",
    a: "Two. GST registration is state-wise, so a fixed place of business in Maharashtra needs its own registration there under the same PAN. Within Gujarat, one registration covers several locations provided the extra ones are recorded as additional places of business.",
  },
  {
    q: "My GST details have changed. Do I need a new registration?",
    a: "Usually not. A changed address within the state, a new partner, an added location or a changed trade name is an amendment in Form GST REG-14, filed within fifteen days of the change. Core fields such as the legal name, the principal place of business and partners or directors need an officer's approval; bank details, contact details and HSN codes update automatically. A place of business in another state is the exception: that is a new registration, not an amendment.",
  },
  {
    q: "How do I cancel a GST registration I no longer need?",
    a: "By applying in Form GST REG-16 within thirty days of the event that makes the registration liable to be cancelled, declaring the stock held and the tax payable on it. The GSTIN moves to Suspended on filing. Returns for earlier periods and the final return still have to be filed. Abandoning the registration instead of cancelling it leaves obligations and late fees running against you.",
  },
  {
    q: "Does a GST registration mean my business is legally registered?",
    a: "No, and this is the most common misunderstanding. A GSTIN is a tax registration. It does not create a company, an LLP or a partnership firm and it does not limit the owner's liability. If you want a registered entity, that is a separate decision about business structure, and it is made before or alongside the GST application rather than instead of it.",
  },
  {
    q: "Should I register voluntarily even though I am under the threshold?",
    a: "Sometimes. Registered business customers often prefer suppliers who can pass on input tax credit, and a GST certificate is one of the proofs banks accept that a proprietorship exists. The cost is that every obligation applies in full from the date of registration, including returns in months with no sales. It is worth deciding on your actual customer base rather than on principle.",
  },
];

/** Blog guides that genuinely cover this ground. */
export const GST_GUIDES = [
  "gst-registration-gujarat-guide",
  "udyam-registration-msme-india",
  "starting-business-gujarat-registration-guide",
];
