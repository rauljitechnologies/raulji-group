/**
 * Guides with a Hindi and a Gujarati version (lib/i18n/content/blog/).
 *
 * Only the slugs, in a file of their own, because the language selector runs in
 * the browser and must not pull the articles in with it. A test holds this list
 * and the content to each other.
 */
export const LOCALISED_ARTICLES = [
  "how-to-choose-business-structure-india",
  "private-limited-company-vs-llp",
  "partnership-vs-proprietorship-india",
  "documents-required-company-registration-india",
  "common-business-registration-mistakes-india",
  "starting-business-gujarat-registration-guide",
  "mca-company-registration-process-india",
  "business-structure-guide-new-entrepreneurs-india",
  "health-insurance-policy-guide-india",
  "health-insurance-panchmahal-gujarat",
  "health-insurance-godhra-gujarat",
  "health-insurance-halol-gujarat",
  "health-insurance-kalol-gujarat",
  "health-insurance-jambughoda-panchmahal",
  "health-insurance-villages-godhra-panchmahal",
  "health-insurance-kakanpur-panchmahal",
  "health-insurance-tuwa-panchmahal",
  "health-insurance-kantadi-panchmahal",
  "gst-registration-gujarat-guide",
  "udyam-registration-msme-india",
  "gujarat-shops-establishments-registration",
  "partnership-deed-checklist-india",
  "after-company-incorporation-compliance-checklist",
  "trademark-registration-india-guide",
  "fssai-registration-food-licence-india",
  "import-export-code-iec-guide",
  "gst-returns-after-registration-india",
  "gst-ecommerce-marketplace-sellers-gujarat",
  "types-of-gst-and-return-forms-india",
] as const;
