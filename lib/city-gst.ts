/**
 * City GST pages: /ahmedabad/gst-registration/ and four more.
 *
 * Permitted by CLAUDE.md rule 17, which since 2026-10-16 has allowed "GST
 * registration pages for the five priority cities, only if Raulji Group offers
 * GST registration". The client's instruction of 2026-12-16 satisfies that
 * condition (see lib/gst.ts), and the same instruction asked for these five.
 * Ahmedabad, Vadodara, Surat, Rajkot and Gandhinagar. Five URLs, no more:
 * rule 17's Appendix C still forbids GST pages for any other city, and
 * extending this list needs a further client decision.
 *
 * THE RULE FOR THIS FILE is the one lib/city-services.ts states and it is not
 * relaxed here: every `localContext`, `whoLocally`, `localFactors` and `faqs`
 * entry below is written for that one city. A page whose content would still
 * read correctly with a different city name substituted into it is a doorway
 * page, and must not ship. What makes each of these pages local is not the
 * city's name but the question local businesses actually arrive with: job-work
 * income in Surat, vendor onboarding in Vadodara and Rajkot, commission income
 * in Ahmedabad's trading markets, and an SEZ unit in Gandhinagar. Those are
 * different GST answers, not the same answer in five places.
 *
 * The quality gate below is rule 17's own, applied literally: a page missing
 * local substance ships `noindex` and stays out of the sitemap and out of every
 * automatic link module, rather than shipping thin.
 *
 * Factual basis, in addition to everything in lib/gst.ts:
 *  - A unit in a Special Economic Zone, or an SEZ developer, makes a separate
 *    application for registration, distinct from the same person's units
 *    outside the zone in that state: proviso to Rule 8(1) of the CGST Rules.
 *    This is what makes GIFT City a different question, and it is the only
 *    statutory point on these pages that is not already on the service page.
 *  - Biometric Aadhaar authentication under Rule 8(4A) was introduced first in
 *    Gujarat, so an appointment at a GST Suvidha Kendra should be expected in
 *    all five cities.
 *
 * No local office is claimed anywhere in this file. Raulji Group works from
 * Vadodara, and only the Vadodara entry may refer to being in the same city.
 */

import type { FAQ } from "./services";
import { getCity } from "./cities";
import { GST_FEE } from "./gst";

/** The URL segment, the same on every city. */
export const GST_CITY_SEGMENT = "gst-registration";

export interface CityGstContent {
  /** City slug, must exist in lib/cities.ts. */
  city: string;
  h1: string;
  title: string;
  metaDescription: string;
  /** Why GST comes up the way it does here. Two or three paragraphs. */
  localContext: string[];
  /** Who, locally, tends to need this. */
  whoLocally: string[];
  /** Considerations that genuinely differ here. Not generic GST facts. */
  localFactors: { title: string; body: string }[];
  faqs: FAQ[];
}

export const CITY_GST: CityGstContent[] = [
  /* ==================== AHMEDABAD ==================== */
  {
    city: "ahmedabad",
    h1: "GST Registration in Ahmedabad",
    title: "GST Registration in Ahmedabad | Raulji Group",
    metaDescription:
      `GST registration for Ahmedabad businesses: which threshold applies to traders with commission income, documents, and the REG-01 filing. Fee ${GST_FEE.full}.`,
    localContext: [
      "Ahmedabad produces more GST registration queries than anywhere else in Gujarat for one structural reason: a very large share of the city's businesses sell outside the state. A trader in Narol, Naroda, Vatva or Odhav who despatches a single consignment to a buyer in Maharashtra or Rajasthan is required to register from that first sale, whatever the turnover is. Businesses that have been operating comfortably below any threshold discover this when their first out-of-state order arrives, usually with the goods already packed.",
      "The second pattern is particular to the city's trading markets. A cloth or yarn trader around Maskati Market, Panchkuva or Ring Road frequently earns commission, brokerage, rent on a godown, or job-work income alongside the goods they sell. The moment any of that exists, the business is no longer an exclusive supplier of goods, so the ₹40 lakh threshold Gujarat notified for goods-only businesses stops applying and the whole business is tested at ₹20 lakh. We see more registrations triggered in Ahmedabad by that distinction than by growth in sales.",
      "Third, Ahmedabad has the state's largest concentration of marketplace sellers. Supplying goods through an e-commerce operator generally requires registration, and the relaxation available since October 2023 for sellers below the threshold only covers supplies made within the state and only on conditions. A seller shipping to buyers in other states through a marketplace is outside it.",
    ],
    whoLocally: [
      "Traders in Narol, Naroda, Vatva and Odhav despatching goods to buyers in other states",
      "Cloth, yarn and accessory traders in the Maskati Market and Panchkuva belt who also earn commission or job-work income",
      "Marketplace and D2C sellers shipping pan-India from warehouses around the city",
      "Pharmaceutical, chemical and engineering suppliers being onboarded as vendors by corporate buyers",
      "Service businesses along the SG Highway and Prahlad Nagar corridor crossing ₹20 lakh",
      "Newly incorporated companies and LLPs whose registered office is in Ahmedabad",
    ],
    localFactors: [
      {
        title: "Commission or job-work income changes your threshold",
        body: "This is the single most common surprise in Ahmedabad's trading markets. ₹40 lakh applies only where the business supplies goods and nothing else. Commission, brokerage, godown rent or job-work receipts make it a supplier of services too, and the limit for the entire business becomes ₹20 lakh. Look at what the ledger actually contains before relying on the higher figure.",
      },
      {
        title: "Premises proof in the old city markets",
        body: "Shops around Panchkuva, Maskati Market and the walled city are often held on arrangements that predate anyone's paperwork, or stand in the name of a family member or a trust. The portal wants a document matching how the premises are held, and a consent letter has to be signed by the person the ownership document names. Getting this in order before filing is what avoids a query, and queries here are common.",
      },
      {
        title: "A co-working address needs the operator's documents",
        body: "Plenty of Ahmedabad businesses register from co-working space on SG Highway or in Prahlad Nagar. It works, provided the operator gives you an agreement, a no-objection certificate and a utility bill for the premises. Some operators supply those as a package and some will not, and the address may be physically verified, so confirm before you commit to it.",
      },
      {
        title: "Expect biometric Aadhaar authentication",
        body: "Gujarat was the first state where biometric authentication under Rule 8(4A) was introduced, and Ahmedabad applicants are routinely asked to attend a GST Suvidha Kendra in person with original documents rather than finishing by OTP. Build the appointment into your timeline; skipping authentication pushes the application towards physical verification and the thirty-day route.",
      },
    ],
    faqs: [
      {
        q: "I sell cloth from Ahmedabad to a buyer in Mumbai. Do I need GST registration even though my turnover is small?",
        a: "Yes. Inter-state supply of goods makes registration compulsory from the first such sale under section 24, so the ₹40 lakh and ₹20 lakh thresholds do not protect you. Register before you despatch. The position for services is different, which is why traders and service providers in the same market get different answers.",
      },
      {
        q: "My firm sells goods but also earns commission. Which threshold applies?",
        a: "₹20 lakh, for the whole business. Gujarat's ₹40 lakh limit applies only to a business supplying exclusively goods, and commission is a supply of services. The same applies to brokerage, godown rent and job-work income. This catches out a lot of Ahmedabad trading firms that assume the higher limit because most of their turnover is goods.",
      },
      {
        q: "Can I use a co-working address on SG Highway for GST registration?",
        a: "Yes, if the operator provides a proper agreement, a no-objection certificate and a recent utility bill for the premises. The address has to be one where the business can actually be found, because it may be physically verified. Ask the operator what documentation they issue before signing up, as it varies between them.",
      },
      {
        q: "Do I need to come to your office in Ahmedabad?",
        a: "We work from Vadodara and the application is filed online, so no. The one appearance that may be required is yours, not ours: biometric Aadhaar authentication at a GST Suvidha Kendra, which is booked in your own city. We tell you what to carry.",
      },
    ],
  },

  /* ==================== VADODARA ==================== */
  {
    city: "vadodara",
    h1: "GST Registration in Vadodara",
    title: "GST Registration in Vadodara | Raulji Group",
    metaDescription:
      `GST registration in Vadodara, handled from our own city: vendor onboarding deadlines, the ₹20 lakh services threshold and REG-01 filing. Fee ${GST_FEE.full}.`,
    localContext: [
      "Vadodara's GST registrations are usually driven by a buyer rather than by turnover. The city's economy runs on supplying large plants and engineering groups, and vendor onboarding at a chemical, pharmaceutical or engineering buyer around Nandesari, Makarpura GIDC, Por, Ranoli or Dabhoi Road asks for a GSTIN before a vendor code is issued and before a purchase order can be raised. The registration is therefore on the critical path of the first order, which is why it tends to be needed in days rather than weeks.",
      "The second pattern is the city's engineering, design and inspection consultancies. They think of themselves as technical businesses rather than tax ones, and they are often surprised that supplying services puts them at the ₹20 lakh threshold rather than ₹40 lakh, with nothing about the nature of the work changing that. Many of them also invoice clients outside Gujarat, which raises a separate question: inter-state supply of services does not force registration below the threshold, unlike goods.",
      "This is also the one city where we are not working at a distance. Raulji Group works from Vadodara, so documents can be checked in person before filing where that is the quicker route, and a vendor onboarding deadline can be worked to directly.",
    ],
    whoLocally: [
      "Vendors and contractors being onboarded by plants at Nandesari, Por, Ranoli and Makarpura GIDC",
      "Engineering, design and inspection consultancies crossing ₹20 lakh of fees",
      "Fabrication, machining and component suppliers despatching to buyers in other states",
      "Transporters and logistics operators working the Vadodara-Halol and Vadodara-Ahmedabad corridors",
      "Retail and food businesses in Alkapuri, Fatehgunj and Gotri asked for a GSTIN by suppliers or aggregators",
      "Newly registered companies and LLPs with a Vadodara registered office",
    ],
    localFactors: [
      {
        title: "Vendor onboarding sets the deadline, not your turnover",
        body: "Most Vadodara plants will not issue a vendor code without a GSTIN, and some ask for the certificate itself rather than just the number. That means the registration has to be complete before the first purchase order, not before the first invoice. Rule 9 gives the officer seven working days, extending to thirty if authentication or verification goes the long way, so starting when the buyer asks is usually starting too late.",
      },
      {
        title: "Services are tested at ₹20 lakh, whatever the work is",
        body: "An engineering consultancy, a testing laboratory, a design office or a maintenance contractor supplies services, so Gujarat's ₹40 lakh goods threshold does not apply to it. At ₹20 lakh of aggregate turnover across India under one PAN, registration is required. Businesses that do both, supply a part and service it, are also at ₹20 lakh.",
      },
      {
        title: "A godown or site office outside Gujarat is a second registration",
        body: "Vadodara contractors frequently take a site office or stores for a project in Maharashtra or Madhya Pradesh. A fixed place of business in another state needs its own registration there under the same PAN; it is not an additional place of business on your Gujarat GSTIN. Within Gujarat the opposite is true: a second yard at Halol or Por is simply recorded on the existing registration.",
      },
      {
        title: "We are in the same city",
        body: "Raulji Group works from Vadodara, which for this service mainly matters at one point: premises proof. Where an address is held on an older arrangement, a shared industrial shed or a family-owned property, the document set can be gone through with you directly before anything is filed, rather than over email after a query has already been raised.",
      },
    ],
    faqs: [
      {
        q: "A Vadodara plant has asked for my GST number before issuing a vendor code. How fast can it be done?",
        a: "The application can usually be ready to file within one to two working days of complete documents. After that the timing is the department's: Rule 9 gives the officer seven working days to approve or query it, extending to thirty where Aadhaar authentication is not completed or the premises are verified. We cannot promise an approval date, so tell the buyer the application is filed and give them the ARN if they will take it.",
      },
      {
        q: "I run an engineering consultancy in Vadodara. Is my limit ₹40 lakh or ₹20 lakh?",
        a: "₹20 lakh. The ₹40 lakh limit Gujarat notified applies only to businesses supplying exclusively goods, and consultancy is a supply of services. If you also sell parts or instruments, you are still at ₹20 lakh, because the business is no longer exclusively goods.",
      },
      {
        q: "I invoice clients in Maharashtra from my Vadodara office. Does that force me to register?",
        a: "Not by itself. Notification 10/2017-Integrated Tax exempts persons making inter-state supplies of services from compulsory registration until the ₹20 lakh threshold is crossed. Goods are the opposite: an inter-state supply of goods requires registration from the first consignment. If you supply both, the goods position governs.",
      },
      {
        q: "Can I meet you in Vadodara to go through the documents?",
        a: "Yes. This is our own city, so where it is quicker to check premises proof and identity documents in person before filing, we do that. For most applications it is not necessary, and nothing about the filing requires you to travel.",
      },
    ],
  },

  /* ==================== SURAT ==================== */
  {
    city: "surat",
    h1: "GST Registration in Surat",
    title: "GST Registration in Surat | Raulji Group",
    metaDescription:
      `GST registration in Surat: why job-work income puts textile units at the ₹20 lakh threshold, how exports count, and the REG-01 filing. Fee ${GST_FEE.full}.`,
    localContext: [
      "Surat is the one city in Gujarat where the threshold question is almost never answered with ₹40 lakh. The reason is job work. Dyeing, printing, embroidery, jari, cutting and stitching are supplies of services, not goods, and a very large part of the textile economy around Ring Road, Sahara Darwaja, Pandesara, Udhna and Katargam runs on exactly that work. A unit that thinks of itself as a fabric business but invoices processing charges is supplying services, so it is tested at ₹20 lakh of aggregate turnover rather than ₹40 lakh.",
      "The second thing particular to Surat is the sheer normality of selling outside the state. Fabric and made-ups go to Mumbai, Delhi, Kolkata and Bengaluru from traders who may be well below any turnover threshold, and inter-state supply of goods requires registration from the first consignment under section 24. In the textile market that means a trader's registration date is often set by their first out-of-state buyer, not by their growth.",
      "Third, the diamond and textile export trade raises a point that regularly catches people out: exports are zero-rated, but they still count towards aggregate turnover. An exporter with no domestic sales at all can therefore cross the threshold and be required to register, and will in practice need the registration anyway to make zero-rated supplies properly.",
    ],
    whoLocally: [
      "Dyeing, printing, embroidery and jari units invoicing job-work charges",
      "Fabric and made-ups traders in the Ring Road, Sahara Darwaja and Salabatpura markets despatching outside Gujarat",
      "Textile and diamond exporters whose turnover is zero-rated but still counted",
      "Weaving and processing units in Pandesara, Udhna and Katargam taking on contract work",
      "Diamond and jewellery businesses in Varachha and Mahidharpura being asked for a GSTIN by buyers",
      "Marketplace sellers shipping garments and home textiles pan-India",
    ],
    localFactors: [
      {
        title: "Job-work charges are services, so your limit is ₹20 lakh",
        body: "A processing house that dyes or prints another party's fabric is supplying a service, however physical the work is. That takes the business out of Gujarat's goods-only ₹40 lakh threshold and puts it at ₹20 lakh. The same is true of a trading unit that also takes in job work on the side: one line of processing income is enough to move the whole business to the lower limit.",
      },
      {
        title: "Exports count towards the threshold even though no tax is charged",
        body: "Aggregate turnover under section 2(6) includes exports and exempt supplies, not just taxable domestic sales. A Surat exporter with turnover entirely outside India is still measured against the threshold. Registration is also what makes a proper zero-rated supply possible, so for most exporters the question is when, not whether.",
      },
      {
        title: "Despatching fabric outside Gujarat sets your registration date",
        body: "Inter-state supply of goods requires registration from the first such sale, so a trader's first Mumbai or Delhi buyer settles the question regardless of turnover. Registering after the consignment has moved is the expensive order to do it in: tax, interest and penalty follow the supply, not the paperwork.",
      },
      {
        title: "Premises proof for shops in the textile markets",
        body: "Shops and galas in the market complexes are commonly held on rent, on arrangements through a family firm, or in a name that does not match the applicant. The portal wants a document that matches how the premises are held, with a consent letter signed by whoever the ownership document names. A mismatch between the address entered and the document uploaded is the most common reason a Surat application is queried.",
      },
    ],
    faqs: [
      {
        q: "My Surat unit only does dyeing and printing job work. Is my GST limit ₹40 lakh?",
        a: "No, it is ₹20 lakh. Job work is a supply of services, and Gujarat's ₹40 lakh threshold applies only to a business supplying exclusively goods. This is the most common misunderstanding in the Surat textile belt, and it means many processing units are required to register far earlier than they expect.",
      },
      {
        q: "I only export. Do I still need GST registration?",
        a: "Usually yes. Exports are zero-rated but they are included in aggregate turnover under section 2(6), so an exporter can cross the threshold with no domestic sales at all. Registration is also required in practice to make zero-rated supplies and to deal with input tax credit on your purchases properly.",
      },
      {
        q: "I sell fabric to a trader in Mumbai once or twice a year. Does that need registration?",
        a: "Yes. Inter-state supply of goods makes registration compulsory from the first such sale under section 24. There is no threshold shelter and no exemption for occasional sales. Register before the consignment leaves Surat.",
      },
      {
        q: "I trade fabric and also take in a little job work. Which threshold applies?",
        a: "₹20 lakh, across the whole business. Once any part of what you supply is a service, the business is no longer an exclusive supplier of goods, and the higher limit is gone for all of it, not just for the job-work portion.",
      },
    ],
  },

  /* ==================== RAJKOT ==================== */
  {
    city: "rajkot",
    h1: "GST Registration in Rajkot",
    title: "GST Registration in Rajkot | Raulji Group",
    metaDescription:
      `GST registration in Rajkot for engineering and casting units: OEM vendor requirements, inter-state despatch rules and REG-01 filing. Fee ${GST_FEE.full}.`,
    localContext: [
      "Rajkot's GST registrations follow its engineering economy. Castings, forgings, machined components, submersible pumps, bearings and diesel engine parts made around Aji GIDC, Metoda, Shapar-Veraval and Bhakti Nagar are despatched to buyers across India as a matter of course, and inter-state supply of goods requires registration from the first consignment. A workshop that has been supplying locally for years crosses that line the day a buyer in Maharashtra, Punjab or Tamil Nadu places an order.",
      "The second driver is vendor onboarding. OEMs and large industrial buyers run a documentation process that typically expects a GSTIN alongside an Udyam certificate and bank details before a vendor code is issued. For a Rajkot supplier the registration is therefore part of winning the order rather than a consequence of having won it, and the sequence matters: a GSTIN cannot be produced retrospectively for an invoice already raised.",
      "Third, Rajkot has a very high proportion of single-owner workshops operating as proprietorships. A proprietorship has no certificate of its own, so the GST certificate is one of the two documents banks most often accept as proof that the business exists, usually alongside Udyam registration, when a current account is opened. That is a legitimate reason to register voluntarily, but it brings every obligation with it, including returns in months with no sales.",
    ],
    whoLocally: [
      "Casting, forging and machining units in Aji GIDC, Metoda and Shapar-Veraval despatching components outside Gujarat",
      "Submersible pump, bearing and engine-part manufacturers being onboarded as OEM vendors",
      "Job-work machining shops invoicing processing charges rather than selling goods",
      "Single-owner workshops needing a current account in the business name",
      "Traders in machine tools and industrial consumables supplying dealers in other states",
      "Service businesses in Bhakti Nagar and Kalavad Road crossing ₹20 lakh",
    ],
    localFactors: [
      {
        title: "The first out-of-state despatch decides it",
        body: "Supplying goods to a buyer in another state requires registration from that first consignment, whatever your turnover. In an engineering cluster where a single order can come from anywhere in India, that is the trigger far more often than the turnover threshold is. Get the registration in place before despatch, not after the invoice.",
      },
      {
        title: "Machining and job work are services, not goods",
        body: "A shop that machines or finishes material supplied by the customer is providing a service, so it sits at the ₹20 lakh threshold rather than ₹40 lakh. Many Rajkot units do both: sell their own castings and take in job work. One line of job-work income moves the whole business to the lower limit.",
      },
      {
        title: "OEM vendor codes come after the GSTIN, not before",
        body: "Large buyers ask for the GSTIN, and often the certificate itself, as part of onboarding. Because approval takes seven working days under Rule 9 and can run to thirty, the registration should be started when the enquiry arrives rather than when the vendor form does. An application reference number is sometimes accepted as an interim, but that is the buyer's call, not the department's.",
      },
      {
        title: "A GST certificate is often what the bank wants",
        body: "For a proprietorship, which has no registration certificate of its own, banks commonly accept a GST certificate together with Udyam registration as proof that the business exists. Registering voluntarily for that reason is allowed. Weigh it against the monthly return obligation that starts on the date of registration and applies even in months with no sales.",
      },
    ],
    faqs: [
      {
        q: "My Rajkot workshop supplies components to a buyer in Pune. Do I need GST registration?",
        a: "Yes, from the first consignment. Inter-state supply of goods makes registration compulsory under section 24 regardless of turnover. The ₹40 lakh and ₹20 lakh thresholds do not apply to that situation at all, so register before you despatch.",
      },
      {
        q: "An OEM wants my GST number for vendor registration. How long will it take?",
        a: "The application can usually be filed within one to two working days of complete documents, after which Rule 9 gives the officer seven working days to approve it or raise a query, extending to thirty where authentication or premises verification goes the longer route. Ask the buyer whether they will accept the application reference number in the meantime; some do.",
      },
      {
        q: "Do I need GST registration to open a current account for my proprietorship?",
        a: "Not necessarily, but it helps. Banks usually want two proofs that the business exists, and for a proprietorship the usual combination is Udyam registration plus either a GST certificate or a shops and establishment registration. If GST is not otherwise required, the shops and establishment route may be the cheaper way to satisfy the bank, because a GST registration brings monthly returns with it.",
      },
      {
        q: "I only do machining on material my customer sends me. Which threshold applies?",
        a: "₹20 lakh. Working on someone else's material is job work, which is a supply of services, so Gujarat's goods-only ₹40 lakh limit does not apply. If you also sell your own castings or components, the business still sits at ₹20 lakh because it is no longer exclusively supplying goods.",
      },
    ],
  },

  /* ==================== GANDHINAGAR ==================== */
  {
    city: "gandhinagar",
    h1: "GST Registration in Gandhinagar",
    title: "GST Registration in Gandhinagar | Raulji Group",
    metaDescription:
      `GST registration in Gandhinagar, including GIFT City SEZ units and exhibitors at Mahatma Mandir. Documents, process and timelines. Fee ${GST_FEE.full}.`,
    localContext: [
      "Gandhinagar is a services capital rather than a trading one, and that decides most of its GST answers. IT and software firms in Infocity and the sectors around it, professional practices serving state departments, training and research organisations and facilities contractors all supply services, so they are tested at ₹20 lakh of aggregate turnover and never at Gujarat's ₹40 lakh goods-only threshold. Several also invoice clients abroad, where turnover is zero-rated but still counts towards the threshold.",
      "GIFT City makes this the one city in the state where registration can be a structural question rather than a procedural one. Under the proviso to Rule 8(1) of the CGST Rules, a unit in a Special Economic Zone, or an SEZ developer, makes a separate application for registration, distinct from the same person's units located outside the zone in that state. A company with an office in Ahmedabad and a unit inside the GIFT SEZ therefore holds more than one Gujarat registration, which is the opposite of the ordinary rule that one registration covers a state. Whether a particular GIFT entity falls inside that position, and how its supplies are treated, has to be established before anything is filed.",
      "The third local pattern is temporary. Exhibitions and conferences at Mahatma Mandir and the Helipad Exhibition Centre bring in businesses from other states to sell for a few days, and a person making taxable supplies in Gujarat without a fixed place of business here registers as a casual taxable person before supplying, rather than relying on their home-state registration.",
    ],
    whoLocally: [
      "IT, software and data businesses in Infocity and the surrounding sectors crossing ₹20 lakh",
      "Companies setting up a unit inside the GIFT City SEZ, which registers separately from their units outside it",
      "Professional practices, training institutes and research organisations serving state departments",
      "Businesses from other states exhibiting or selling at Mahatma Mandir and the Helipad Exhibition Centre",
      "Facilities, catering and manpower contractors working on the sector campuses",
      "Newly incorporated companies and LLPs with a registered office in Gandhinagar",
    ],
    localFactors: [
      {
        title: "A GIFT City SEZ unit is a separate registration",
        body: "The proviso to Rule 8(1) requires a person with a unit in a Special Economic Zone, or an SEZ developer, to apply separately for that unit, distinct from their units outside the zone in the same state. So a group with a Gandhinagar or Ahmedabad office and a GIFT SEZ unit does not simply add the unit as another place of business. Establish which side of that line each entity sits on before filing, because correcting it afterwards means a fresh application rather than an amendment.",
      },
      {
        title: "Services are tested at ₹20 lakh, exports included",
        body: "An IT or professional services business in Infocity sits at ₹20 lakh, not ₹40 lakh, and export turnover counts towards that figure under section 2(6) even though it is zero-rated. A firm billing entirely in foreign currency can therefore be required to register, and will generally want to be registered in order to handle zero-rated supplies and input tax credit correctly.",
      },
      {
        title: "Exhibiting here from another state means a casual registration",
        body: "A business with no fixed place of business in Gujarat that sells at an event at Mahatma Mandir registers as a casual taxable person before making taxable supplies, rather than invoicing on its home-state GSTIN. This has its own application and its own validity period, so it needs to be set up ahead of the event date rather than on arrival.",
      },
      {
        title: "Government work brings documentation, not a different threshold",
        body: "Supplying state departments and public bodies from Gandhinagar usually means tender and empanelment paperwork that asks for a GSTIN early. The registration requirement itself is unchanged by who the customer is; what changes is how soon you have to be able to produce the number. Start before the bid, not after the award.",
      },
    ],
    faqs: [
      {
        q: "My company has an office in Ahmedabad and a unit in GIFT City. Do I need two GST registrations?",
        a: "Yes. Under the proviso to Rule 8(1) of the CGST Rules, a unit in a Special Economic Zone or an SEZ developer applies separately for registration, distinct from the same person's units located outside the zone in that state. The usual rule that one registration covers a whole state does not apply here, and the GIFT unit is registered on its own application.",
      },
      {
        q: "My Gandhinagar software firm bills only overseas clients. Do I have to register?",
        a: "Quite possibly. Export of services is zero-rated, but it is included in aggregate turnover under section 2(6), so the ₹20 lakh threshold is measured on it. Most export-only firms also want the registration in order to make zero-rated supplies properly and to deal with input tax credit on their costs.",
      },
      {
        q: "I am exhibiting at Mahatma Mandir for four days and I am registered in Maharashtra. What do I need?",
        a: "Registration as a casual taxable person in Gujarat, applied for before you start making taxable supplies here. It is a separate application from your Maharashtra registration, has a limited validity period and should be arranged ahead of the event rather than at the venue.",
      },
      {
        q: "Is my threshold ₹40 lakh if my Gandhinagar business sells software licences?",
        a: "No. The ₹40 lakh limit Gujarat notified applies only to businesses supplying exclusively goods, and software and IT work are supplies of services. Your threshold is ₹20 lakh of aggregate turnover, counted across India under one PAN.",
      },
    ],
  },
];

/**
 * Rule 17's quality gate, applied literally.
 *
 * The client's implementation prompt of 15 Oct 2026 requires at least six of
 * eight local fields to be filled, and says a page below that ships `noindex`,
 * out of the sitemap and out of every automatic link module. Counting it here
 * rather than trusting an author to remember means a thin page is impossible to
 * ship by accident: it degrades itself.
 *
 * The eight fields, chosen to be the ones that carry local substance: three
 * paragraphs of local context, the local audience list, two local factors, and
 * two local FAQs. A page with a city name in the H1 and nothing below it scores
 * zero and is excluded.
 */
export function localFieldScore(entry: CityGstContent) {
  const checks = [
    Boolean(entry.localContext[0]?.trim()),
    Boolean(entry.localContext[1]?.trim()),
    Boolean(entry.localContext[2]?.trim()),
    entry.whoLocally.length >= 4,
    Boolean(entry.localFactors[0]?.body.trim()),
    Boolean(entry.localFactors[1]?.body.trim()),
    Boolean(entry.faqs[0]?.a.trim()),
    Boolean(entry.faqs[1]?.a.trim()),
  ];
  return checks.filter(Boolean).length;
}

export const LOCAL_FIELD_GATE = 6;

/** Whether this page may be indexed, listed in the sitemap and linked to. */
export function isIndexable(entry: CityGstContent) {
  return localFieldScore(entry) >= LOCAL_FIELD_GATE;
}

export function getCityGstParams() {
  return CITY_GST.map((entry) => ({ city: entry.city }));
}

/** Look up one city's GST page. */
export function getCityGst(citySlug: string) {
  const entry = CITY_GST.find((item) => item.city === citySlug);
  if (!entry) return null;

  const city = getCity(entry.city);
  if (!city) return null;

  return {
    entry,
    city,
    path: `/${entry.city}/${GST_CITY_SEGMENT}/`,
    indexable: isIndexable(entry),
  };
}

/**
 * The cities whose GST page may be linked to automatically, for the service
 * page, the city pages and the sitemap. A page below the gate is absent from
 * this list by construction, which is what keeps the gate from being something
 * a later edit can forget.
 */
export const GST_CITY_LINKS = CITY_GST.filter(isIndexable).map((entry) => {
  const city = getCity(entry.city);
  return {
    slug: entry.city,
    name: city?.name ?? entry.city,
    path: `/${entry.city}/${GST_CITY_SEGMENT}/`,
  };
});

/** Cities with a GST page at all, indexable or not. Used by the route. */
export const CITIES_WITH_GST_PAGES = CITY_GST.map((entry) => entry.city);

/**
 * Build-time guards. A city slug that stops matching lib/cities.ts, or a sixth
 * city added without a client decision, fails the build rather than shipping.
 */
if (process.env.NODE_ENV !== "production") {
  const PERMITTED = ["ahmedabad", "vadodara", "surat", "rajkot", "gandhinagar"];

  for (const entry of CITY_GST) {
    if (!getCity(entry.city)) {
      throw new Error(`city-gst: unknown city slug "${entry.city}"`);
    }
    if (!PERMITTED.includes(entry.city)) {
      throw new Error(
        `city-gst: "${entry.city}" is not one of the five priority cities rule 17 permits a GST page for`,
      );
    }
  }
  if (new Set(CITY_GST.map((e) => e.city)).size !== CITY_GST.length) {
    throw new Error("city-gst: two entries for the same city");
  }
}
