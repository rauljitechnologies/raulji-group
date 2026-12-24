import { SITE } from "@/lib/site";
import { CONFIRMATION_BODY, CONFIRMATION_HEADING } from "@/lib/thank-you";

/**
 * The enquiry form's wording. In a file of its own because the form is a client
 * component: importing the full dictionary there would send all three languages
 * to every visitor. English is the default; the other two arrive as a prop.
 */
export interface FormCopy {
  heading: string;
  lead: string;
  need: string;
  needPlaceholder: string;
  groups: Record<string, string>;
  options: Record<string, string>;
  name: string;
  namePlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  email: string;
  business: string;
  businessPlaceholder: string;
  city: string;
  cityPlaceholder: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  sending: string;
  privacy: string;
  call: string;
  errors: { name: string; phone: string; email: string; server: string; network: string };
  confirmHeading: string;
  confirmBody: string;
  urgent: string;
  next: string;
}

export const FORM_EN: FormCopy = {
  heading: "Start your business",
  lead: "Tell us what you need and a member of the Raulji Group team will get back to you.",
  need: "What do you need help with?",
  needPlaceholder: "Select what you need help with",
  // Empty: the option values are already the English labels.
  groups: {},
  options: {},
  name: "Your name",
  namePlaceholder: "Full name",
  phone: "Phone / WhatsApp",
  phonePlaceholder: "10-digit mobile number",
  email: "Email",
  business: "Business / company name",
  businessPlaceholder: "Registered or proposed name",
  city: "City",
  cityPlaceholder: "e.g. Vadodara",
  message: "Anything else we should know?",
  messagePlaceholder: "Number of partners, business activity, any deadline...",
  submit: "Get Business Guidance",
  sending: "Sending",
  privacy: "We use your details only to respond to this enquiry. Prefer to talk?",
  call: "Call",
  errors: {
    name: "Please enter your name.",
    phone: "Enter a valid 10-digit mobile number.",
    email: "Enter a valid email address.",
    server: "Something went wrong. Please try again.",
    network: `Network problem while submitting. Please try again or call ${SITE.phone.display}.`,
  },
  confirmHeading: CONFIRMATION_HEADING,
  confirmBody: CONFIRMATION_BODY,
  urgent: "If your matter is urgent, call",
  next: "See what happens next",
};
