import type { IconName } from "@/components/ui/Icon";

/**
 * Legal copy from the approved design (Legal.dc.html). DRAFT — must be reviewed
 * by Kaachi Estates' legal adviser before launch. Contact details are substituted
 * from site config at render time (see components/legal/LegalDocument.tsx).
 */
export type LegalSection = [string, string[], (string[] | null)?, ([string, string][] | null)?, string?];
export type LegalDoc = { title: string; intro: string; glance?: { icon: IconName; t: string; d: string }[]; sections: LegalSection[] };
export type LegalKey = "privacy" | "terms" | "disclaimer";

export const LEGAL_UPDATED = "2026-12-15";

export const legalDocs: Record<LegalKey, LegalDoc> = {
      privacy: {
        title: 'Privacy Policy',
        intro: 'What we collect when you use this website, why we collect it, who sees it and how you stay in control. Plain words, no surprises.',
        glance: [
          { icon: 'document', t: 'What we collect', d: 'Only what you type into our forms (such as your name, email, phone number and message) and basic, anonymous website statistics.' },
          { icon: 'chat', t: 'Why we collect it', d: 'To reply to you, share the project details you asked for, arrange calls or site visits, and send updates if you agree.' },
          { icon: 'shield', t: 'Who sees it', d: 'The Kaachi Estates team and the service providers that run this website for us. We never sell your information.' },
          { icon: 'key', t: 'Your control', d: 'Ask us to see, correct or delete your information, or stop messages, at any time by email or WhatsApp.' }
        ],
        sections: [
          ['Who we are', ['Kaachi Estates is a residential developer in Bhutan, founded by Sonam Tshering. In this policy, "we", "us" and "our" mean Kaachi Estates; "you" means anyone who visits this website or contacts us through it.', 'We wrote this policy to meet the privacy duties in the Information, Communications and Media Act of Bhutan 2018, which asks online services to protect users\' personal information and to publish a privacy policy that is easy to find.']],
          ['Information you give us', ['We only collect personal information that you choose to type into a form on this website. Each form asks for the following:'], null, [
            ['Contact form', 'Full name, email, phone number with country code, the topic of your enquiry and your message.'],
            ['Register Interest', 'Full name, email, phone number, the country you live in, how you prefer to be contacted, preferred location, property type and an optional message.'],
            ['Project enquiry (Babesa Project page)', 'Full name, phone number or email, and your question.'],
            ['NRB Desk', 'For a consultation: full name, email, the country you live in and your preferred call time. For the buyer checklist: first name and email.'],
            ['Partner With Us (landowners)', 'Full name, phone number, email, land location, approximate land size, how you would like to meet and any other details you add.']
          ]],
          ['Information collected automatically', ['When you browse the website, our hosting and analytics tools may record standard technical information: browser and device type, pages visited, time spent, the website that referred you and an approximate location based on your IP address. We use this only in combined, anonymous form to understand which pages help visitors and to keep the website secure.'], ['We do not ask for your CID, passport, bank details or card details on this website.', 'We never take bookings or payments through this website.']],
          ['How we use your information', ['We use your information only for the purpose you gave it to us:'], ['To reply to your enquiry by email, phone or WhatsApp.', 'To share details, brochures, floor plans and prices you request for our developments.', 'To arrange site visits, calls or consultations, including with a family member you name.', 'To assess land partnership proposals from landowners.', 'To send project updates and new launch news, only if you agreed to receive them.', 'To keep records required by law and to protect buyers and Kaachi Estates from fraud.']],
          ['Marketing messages', ['We send marketing messages only to people who have agreed to receive them, for example by ticking the consent box on a form. We do not send unsolicited bulk email.', 'Messages may come by email, WhatsApp, SMS or phone. Every email includes a way to unsubscribe. You can also reply "STOP" on WhatsApp or SMS, or email info@kaachiestates.com, and we will stop within 7 working days.']],
          ['Who we share it with', ['We do not sell, rent or trade your personal information. We share it only when needed:'], ['With service providers that host this website, run our email and forms, or measure website use. They may only use your information to provide that service to us.', 'With a bank or financial institution, only when you ask us to help with your home loan documents.', 'With government bodies such as the National Land Commission Secretariat or Thimphu Thromde, only as required to complete a purchase you have agreed to.', 'With authorities, when Bhutanese law or a court order requires it.']],
          ['Storage, security and retention', ['Your information is stored on secure, access-controlled systems. Only the Kaachi Estates team members who need it can see it. Some of our service providers may store data on servers outside Bhutan; we choose providers with recognised security standards.', 'We keep enquiry information for up to 24 months after our last contact with you, then delete it. If you buy a home with us, we keep your records for as long as your agreement and Bhutanese law require.']],
          ['Your choices and rights', ['You can contact us at any time to:'], ['See the personal information we hold about you.', 'Correct anything that is wrong or out of date.', 'Ask us to delete your information, unless the law requires us to keep it.', 'Withdraw your consent to marketing messages.'], null, 'We reply to every request within 30 days. Email info@kaachiestates.com or WhatsApp +975 17537171.'],
          ['Cookies', ['Cookies are small files stored by your browser. We use essential cookies to make the website work, and analytics cookies to count visits and see which pages are useful. We do not use cookies to show you advertising on other websites.', 'You can block or delete cookies in your browser settings. The website will still work, though some features may not remember your choices.']],
          ['Children', ['This website is meant for adults looking to buy a home or partner on land. We do not knowingly collect information from anyone under 18. If you believe a child has sent us their details, contact us and we will delete them.']],
          ['Changes to this policy', ['We may update this policy when our services or the law change. The date at the top of the page shows the latest version. We will not reduce your rights without telling you clearly on this page.']]
        ]
      },
      terms: {
        title: 'Terms of Use',
        intro: 'The rules for using this website. By using the website, you agree to these terms.',
        sections: [
          ['About these terms', ['These terms apply to this website, run by Kaachi Estates, a residential developer in Bhutan. Please read them with our Privacy Policy and Disclaimer.']],
          ['Using this website', ['You may use this website to learn about Kaachi Estates and its developments and to contact us. When you use it, you agree:'], ['To give true and accurate information in any form.', 'Not to misuse the website: no hacking, harmful code, automated scraping or attempts to disrupt it.', 'Not to copy or republish our content for commercial use without written permission.']],
          ['Project information', ['We work to keep project details accurate and current. Images are architectural visualisations, and some photos of Thimphu and Paro are shown for context only. Specifications, distances and timelines describe the project as planned and may be refined during construction.', 'The terms of any purchase, including the home, its measured areas, price, payment schedule and handover date, are set only in the written agreement you sign with Kaachi Estates.']],
          ['Enquiries, bookings and payments', ['Sending an enquiry or registering your interest does not reserve a home and does not commit you to buy. A home is reserved only after a booking is confirmed in writing by Kaachi Estates.'], ['Prices are shared on request and are fixed once set out in your agreement.', 'Payments are made in stages linked to construction progress, as written in your agreement.', 'Make payments only to the bank account confirmed in writing by Kaachi Estates. We will never ask you to pay through this website or to a personal account.']],
          ['Intellectual property', ['All content on this website belongs to Kaachi Estates or is used with permission. This includes the name, the logo and its ཀ (Ka) emblem, text, architectural visualisations, plans and design. You may share links to our pages, but you may not reuse this content without our written permission.']],
          ['Links to other websites', ['We may link to banks, government offices and other useful websites. We are not responsible for their content or privacy practices.']],
          ['Limitation of liability', ['We provide this website in good faith. To the extent the law allows, Kaachi Estates is not responsible for losses caused by relying on website content alone, by temporary unavailability of the website, or by viruses or technical faults outside our control. Nothing in these terms limits any right you have under the Consumer Protection Act of Bhutan 2012.']],
          ['Changes to these terms', ['We may update these terms from time to time. The date at the top of the page shows the latest version. Using the website after a change means you accept the updated terms.']],
          ['Governing law', ['These terms are governed by the laws of the Kingdom of Bhutan. Any dispute will first be discussed with us in good faith; if it cannot be resolved, it will be settled by the courts of Bhutan.']]
        ]
      },
      disclaimer: {
        title: 'Disclaimer',
        intro: 'What the information on this website is, and is not. Please read this before making any decision about buying a home.',
        sections: [
          ['General information only', ['Everything on this website is general information to help you learn about Kaachi Estates and our developments. It is not an offer or a contract. Only a written agreement signed by Kaachi Estates is binding.']],
          ['Images and visualisations', ['Building images are architectural visualisations. The finished building, colours, landscaping and surroundings may differ. Photos of Thimphu, Paro and Bhutanese landscapes are included for context and are marked where they do not show our own project.']],
          ['Project details', ['Construction progress, specifications, brands, nearby places and the expected handover date are shared in good faith based on current information. Brands may be replaced with equivalent quality if a product becomes unavailable. Distances to schools, hospitals and markets are approximate.']],
          ['Prices, payments and availability', ['Prices, the booking amount and the payment schedule are shared directly when you enquire. Availability changes as homes are booked; please confirm with us before deciding.']],
          ['Financial and legal matters', ['Nothing on this website is financial, tax or legal advice. Home loans are approved by banks under their own rules and rates. Information about government fees, taxes, Lag Thram transfer and Power of Attorney comes from public sources and may change. Please check current rules with the relevant authority, and take independent legal advice before signing any agreement.']],
          ['Information from third parties', ['Some guides refer to public information from banks and government bodies such as the National Land Commission Secretariat and Thimphu Thromde. We are not responsible for changes made by those bodies after publication.']],
          ['Official communication', ['Kaachi Estates contacts you only from info@kaachiestates.com and +975 17537171. If you receive a request for money from any other address or number, do not pay. Confirm it with us first through these official channels.']]
        ]
      }
    };
