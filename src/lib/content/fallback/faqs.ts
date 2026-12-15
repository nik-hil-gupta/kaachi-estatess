import type { FaqGroup } from "../types";

/** FAQ fallback content from the approved design. Edit in Sanity ("FAQ" documents) once configured. */
export const faqGroups: FaqGroup[] = [
  {
    id: "about",
    title: "About Kaachi Estates",
    items: [
      { q: "Who is Kaachi Estates?", a: "Kaachi Estates is a Bhutanese residential real estate company creating thoughtfully designed homes and apartments for Bhutanese families — those living here, and those building lives abroad who want a permanent place to return to." },
      { q: "What does Kaachi Estates do?", a: "We acquire land, partner with landowners, build residential homes and apartments, and stay with buyers through the ownership process." },
    ],
  },
  {
    id: "buy",
    title: "Buying a Home",
    items: [
      { q: "How do I start?", a: "Explore our developments and send an enquiry or register your interest. We will follow up to understand what you are looking for." },
      { q: "Is registering interest a commitment?", a: "No. It simply means we will keep you informed about relevant developments." },
      { q: "Can I visit a development?", a: "Yes. Site visits can be arranged with our team; overseas buyers can send a family member." },
    ],
  },
  {
    id: "nrb",
    title: "NRB & Overseas Buyers",
    items: [
      { q: "Can I buy while living abroad?", a: "Yes, as long as you are a Bhutanese citizen. Living, working or holding permanent residency abroad (for example in Australia) does not change this. Property in Bhutan can only be owned by Bhutanese citizens, so anyone who has taken another country's citizenship cannot buy." },
      { q: "Do I need a Power of Attorney?", a: "It may be useful if someone needs to act for you at certain steps. Please take independent legal advice on preparing one." },
      { q: "Can we talk outside Bhutan office hours?", a: "Yes. Our office hours are Monday to Friday, 9:00 AM to 5:00 PM Bhutan Time. Tell us your time zone and we will propose a call time that suits you." },
    ],
  },
  {
    id: "finance",
    title: "Payments, Pricing & Financing",
    items: [
      { q: "Will I get construction updates?", a: "Yes. Every buyer receives a construction progress update every month." },
      { q: "Do you arrange housing loans?", a: "Loans are provided and approved by banks such as Bank of Bhutan, BNB and Druk PNB. Kaachi Estates does not arrange or guarantee loans; we share the project documents your bank asks for." },
      { q: "How are payments structured?", a: "Your price is fixed and payments are made in stages linked to construction progress. The booking amount and stage-wise schedule are shared when you enquire and set out in your agreement." },
    ],
  },
  {
    id: "docs",
    title: "Documentation",
    items: [{ q: "What documents will I need?", a: "Typically proof of identity and contact details, plus income documents if you use a loan. We will confirm a list for your situation. We never ask for identity or financial documents through this website." }],
  },
  {
    id: "quality",
    title: "Construction and Quality",
    items: [{ q: "How do you approach quality?", a: "Our approach is described in the Kaachi Standard. The full specifications for the Babesa Project are on its project page." }],
  },
  {
    id: "handover",
    title: "Handover",
    items: [{ q: "What happens before handover?", a: "Your home is checked room by room, walked through with you or a family member you nominate, and any outstanding items are put right before you receive the keys and complete ownership registration." }],
  },
  {
    id: "land",
    title: "Landowner Partnerships",
    items: [
      { q: "How does a joint venture work?", a: "Typically you contribute land and Kaachi Estates plans and builds; how the development is shared is agreed in writing before work begins." },
      { q: "Do you publish fixed sharing terms?", a: "No. Every partnership is assessed individually and no returns are promised in advance." },
    ],
  },
  {
    id: "general",
    title: "General Enquiries",
    items: [
      { q: "How can I contact Kaachi Estates?", a: "Email info@kaachiestates.com, or call or WhatsApp us on the number published on our Contact page." },
      { q: "How do I know a message is genuine?", a: "We only use the email address and numbers published on this website. Confirm any payment request through these channels before sending money." },
    ],
  },
];
