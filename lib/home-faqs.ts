import { PROFESSIONAL_FEE, type FAQ } from "./services";

/**
 * The general FAQs.
 *
 * These are the questions that are not specific to one registration structure.
 * `/faqs/` renders all of them as its "General" section; the homepage takes the
 * six in `HOME_ANSWERS` below and leaves the rest here.
 *
 * The first two are the entity questions from the brief's AEO section. They are
 * written literally and short because an answer engine wants one unambiguous
 * sentence about what this organisation is and what it sells. Nothing in either
 * is a claim that would need verifying: the group's own account of itself, and
 * a list of the four registration services that have pages on this site.
 */
export const GENERAL_FAQS: FAQ[] = [
  {
    q: "What does Raulji Group do?",
    a: "Raulji Group provides business consulting, business registration, business structuring and related business solutions for entrepreneurs and businesses. It works through two brands: Raulji Consulting Services, which covers the consulting and business-services work on this site, and Raulji Technologies, the group's technology brand, which operates on its own website.",
  },
  {
    q: "What business registration services does Raulji Group provide?",
    a: "Four: Private Limited Company Registration, LLP Registration, Partnership Firm Registration and Proprietorship Registration. Each has its own page covering eligibility, documents, process and cost. Raulji Group prepares and files these applications on your behalf; it is a private business-services firm, not a government department.",
  },
  {
    q: "Is Raulji Group a government agency?",
    a: "No. Raulji Group is a private business-services firm. We are not a government department and are not affiliated with the Ministry of Corporate Affairs, the GST department or any other authority. We prepare and file applications on your behalf, and approval always rests with the relevant authority.",
  },
  {
    q: "Which business structure should I choose?",
    a: "It depends on three things: whether you will have co-owners, whether you intend to raise outside investment, and how much liability the business carries. A single owner starting small usually begins as a proprietorship. Two or more people who want liability capped generally choose an LLP. Founders planning to raise equity or issue ESOPs need a Private Limited Company, because it is the only one of the four that can issue shares.",
  },
  {
    q: "How long does business registration take in India?",
    a: "With complete documents, a Private Limited Company commonly takes around 7 to 12 working days and an LLP around 7 to 10. A partnership deed can be executed within a few days, with Registrar of Firms timelines varying by state. A proprietorship has no incorporation step, so its setup time is whatever its registrations take: Udyam is usually issued online the same day, and GST is generally granted within 7 working days, or up to 30 if the premises are physically verified. These are estimates: government processing times vary.",
  },
  {
    q: "What does registration cost?",
    a: `Our professional fee is ${PROFESSIONAL_FEE.pvt} for a Private Limited Company and ${PROFESSIONAL_FEE.llp} for an LLP. Government filing fees and stamp duty are payable in addition and depend on the state and the capital involved. For Partnership Firm and Proprietorship registration, the cost depends on which registrations your specific activity needs, so we quote after understanding the business.`,
  },
  {
    q: "Do I need to visit your office to register a business?",
    a: "No. Company and LLP incorporation is filed online with the Registrar of Companies, and digital signatures are issued through video and Aadhaar-based verification, so the process can be completed remotely from anywhere in Gujarat or any other Indian state. Documents are exchanged digitally. Partnership firm registration is handled by each state's Registrar of Firms, and we confirm what that involves for your state before starting. You are welcome to visit us in Vadodara if you prefer to discuss things in person.",
  },
  {
    /*
     * Added 2026-12-19 for the homepage FAQ the client asked for (Gujarat and
     * India founders' top questions). Every figure is the one already
     * published: fees from PROFESSIONAL_FEE, timelines from the structure
     * pages, audit thresholds from lib/comparison.ts.
     */
    q: "Private Limited Company or LLP: which costs more and takes longer?",
    a: `Our professional fee is ${PROFESSIONAL_FEE.pvt} for a Private Limited Company and ${PROFESSIONAL_FEE.llp} for an LLP, with government fees and stamp duty payable in addition, depending on the capital and the state. With complete documents, a company commonly takes around 7 to 12 working days and an LLP around 7 to 10; both are estimates. The bigger difference comes after registration: a company needs a statutory audit from its first year and annual ROC filings, while an LLP files Form 8 and Form 11 and needs an audit only if turnover exceeds ₹40 lakh or contribution exceeds ₹25 lakh.`,
  },
  {
    q: "What documents do I need to register a company or LLP?",
    a: "For each director or partner: PAN, Aadhaar, an identity proof such as a voter ID, passport or driving licence, an address proof in their own name such as a recent bank statement or utility bill, and a passport-size photograph. For the registered office: a recent electricity bill or property tax receipt, plus the rent agreement and a no-objection certificate from the owner where the premises are rented. A foreign national director or partner also needs a passport and notarised or apostilled documents. We confirm the exact list for your case before anything is prepared.",
  },
  {
    q: "Can I change my business structure later?",
    a: "Yes. A proprietorship can be moved into a partnership, LLP or company, a partnership firm can convert to an LLP or a company, and an LLP can convert to a company, each subject to conditions in the relevant law. Conversion is not free: it means new registrations, new bank accounts and updating vendor and customer records, so it is worth getting the choice roughly right at the start.",
  },
];

/**
 * The answers the homepage carries.
 *
 * The homepage used to render all eight of the above in an accordion, which the
 * design brief rules out: it lists a large FAQ among the things that belong on
 * a dedicated page rather than the homepage, and it asks instead for short
 * answer blocks that state what the group is.
 *
 * So the homepage keeps the two entity questions and the one that stops a
 * reader mistaking a private firm for a government body, and sends everything
 * else to `/faqs/`, which still renders all eight. They are taken by reference
 * rather than retyped, so the wording cannot drift between the two pages, and
 * the homepage's FAQPage schema is built from exactly this array, so the markup
 * still matches what is visible on it.
 */
export const HOME_ANSWERS: FAQ[] = [
  GENERAL_FAQS[0]!,
  GENERAL_FAQS[1]!,
  GENERAL_FAQS[2]!,
  /*
   * Added 2026-12-19 at the client's request: the three questions founders in
   * Gujarat and elsewhere in India ask first (cost and timeline, documents,
   * whether they must come to Vadodara). Looked up by question rather than
   * index, so reordering GENERAL_FAQS cannot swap in the wrong answer.
   */
  ...[
    "Private Limited Company or LLP: which costs more and takes longer?",
    "What documents do I need to register a company or LLP?",
    "Do I need to visit your office to register a business?",
  ].map((q) => {
    const faq = GENERAL_FAQS.find((f) => f.q === q);
    if (!faq) throw new Error(`HOME_ANSWERS: no general FAQ "${q}"`);
    return faq;
  }),
];
