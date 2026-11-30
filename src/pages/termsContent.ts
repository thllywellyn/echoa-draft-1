export type ContentItem = { kind: "paragraph" | "bullet"; text: string };

export type LegalSection = { number: string; title: string; body: ContentItem[] };

export const sections: LegalSection[] = [
  {
    number: "01",
    title: "Introduction",
    body: [
      {
        kind: "paragraph",
        text: "Welcome to ECHOA.",
      },
      {
        kind: "paragraph",
        text: "This website is operated under the brand name ECHOA — Brand Content Company (referred to as “ECHOA”, “we”, “us” or “our”).",
      },
      {
        kind: "paragraph",
        text: "These Terms & Conditions govern access to and use of the ECHOA website, including its pages, portfolio, written material, visual content, contact facilities and other publicly available information.",
      },
      {
        kind: "paragraph",
        text: "By accessing or using this website, you acknowledge that you have read and understood these Terms. If you do not agree with them, please discontinue use of the website.",
      },
      {
        kind: "paragraph",
        text: "These Terms govern website usage only. Separate written agreements will govern professional engagements, client projects, production services, talent arrangements and other commercial relationships.",
      },
    ],
  },
  {
    number: "02",
    title: "About ECHOA",
    body: [
      {
        kind: "paragraph",
        text: "ECHOA is a brand content company providing creative and content-related services, which may include:",
      },
      {
        kind: "bullet",
        text: "Brand content strategy and planning.",
      },
      {
        kind: "bullet",
        text: "Creative direction and concept development.",
      },
      {
        kind: "bullet",
        text: "Campaign development and execution.",
      },
      {
        kind: "bullet",
        text: "Photography and videography production.",
      },
      {
        kind: "bullet",
        text: "Product, fashion, jewellery and beauty content.",
      },
      {
        kind: "bullet",
        text: "Styling and production coordination.",
      },
      {
        kind: "bullet",
        text: "Editing and post-production.",
      },
      {
        kind: "bullet",
        text: "Content delivery and publishing support, where agreed.",
      },
      {
        kind: "bullet",
        text: "Other creative and production services offered from time to time.",
      },
      {
        kind: "paragraph",
        text: "The services and capabilities displayed on this website are indicative and may change.",
      },
      {
        kind: "paragraph",
        text: "The availability, scope, pricing, deliverables, timelines and conditions of any professional engagement will be confirmed separately in writing.",
      },
    ],
  },
  {
    number: "03",
    title: "Eligibility and Lawful Use",
    body: [
      {
        kind: "paragraph",
        text: "By using this website, you confirm that:",
      },
      {
        kind: "bullet",
        text: "You are legally capable of accessing and using the website.",
      },
      {
        kind: "bullet",
        text: "You will provide accurate information when submitting an enquiry.",
      },
      {
        kind: "bullet",
        text: "You will not use the website for unlawful, fraudulent or misleading purposes.",
      },
      {
        kind: "bullet",
        text: "You will not attempt to interfere with the website’s operation or security.",
      },
      {
        kind: "bullet",
        text: "You will respect the intellectual property and privacy rights of ECHOA and third parties.",
      },
      {
        kind: "paragraph",
        text: "Where you access the website on behalf of a business or organisation, you confirm that you are authorised to represent that organisation for the relevant communication.",
      },
    ],
  },
  {
    number: "04",
    title: "Website Information and Accuracy",
    body: [
      {
        kind: "paragraph",
        text: "ECHOA makes reasonable efforts to ensure that the information displayed on this website is accurate and current.",
      },
      {
        kind: "paragraph",
        text: "However, website content may be updated, modified, corrected or removed without prior notice.",
      },
      {
        kind: "paragraph",
        text: "The following are provided for general informational and portfolio purposes:",
      },
      {
        kind: "bullet",
        text: "Service descriptions.",
      },
      {
        kind: "bullet",
        text: "Project descriptions.",
      },
      {
        kind: "bullet",
        text: "Creative examples.",
      },
      {
        kind: "bullet",
        text: "Images and videos.",
      },
      {
        kind: "bullet",
        text: "Pricing references, if displayed.",
      },
      {
        kind: "bullet",
        text: "Timelines and indicative capabilities.",
      },
      {
        kind: "bullet",
        text: "Case studies and brand references.",
      },
      {
        kind: "paragraph",
        text: "Their appearance does not constitute a binding offer, quotation, guarantee or commitment unless expressly confirmed in writing by ECHOA.",
      },
      {
        kind: "paragraph",
        text: "ECHOA reserves the right to correct errors, omissions and outdated information.",
      },
    ],
  },
  {
    number: "05",
    title: "Intellectual Property Owned by ECHOA",
    body: [
      {
        kind: "paragraph",
        text: "Unless otherwise identified, original materials owned by ECHOA and displayed on this website are protected by applicable intellectual property laws.",
      },
      {
        kind: "paragraph",
        text: "These may include:",
      },
      {
        kind: "bullet",
        text: "ECHOA’s name, logo, emblem and brand identity.",
      },
      {
        kind: "bullet",
        text: "Original website design and layouts.",
      },
      {
        kind: "bullet",
        text: "Original written content and descriptions.",
      },
      {
        kind: "bullet",
        text: "Original graphic elements and illustrations.",
      },
      {
        kind: "bullet",
        text: "Original presentations and branded materials.",
      },
      {
        kind: "bullet",
        text: "Original photographs, videos and other creative works owned by ECHOA.",
      },
      {
        kind: "bullet",
        text: "Proprietary creative frameworks, documents and materials.",
      },
      {
        kind: "paragraph",
        text: "No visitor may reproduce, distribute, modify, commercially exploit, republish or create derivative works from ECHOA-owned materials without prior written authorisation.",
      },
      {
        kind: "paragraph",
        text: "Accessing this website does not grant any ownership, assignment or commercial licence over ECHOA’s intellectual property.",
      },
      {
        kind: "bullet",
        text: "THIRD-PARTY CONTENT AND PORTFOLIO MATERIAL",
      },
      {
        kind: "paragraph",
        text: "ECHOA may display selected projects, campaigns, photographs, videos, creative collaborations and portfolio examples involving clients, brands, models, performers, photographers, videographers, production houses, stylists, agencies and other third parties.",
      },
      {
        kind: "paragraph",
        text: "Such material may contain rights belonging to different parties.",
      },
      {
        kind: "paragraph",
        text: "The appearance of any material on this website does not automatically mean that ECHOA owns every underlying copyright, trademark, performance right or other intellectual property right.",
      },
      {
        kind: "paragraph",
        text: "ECHOA will use such material subject to the permissions, licences, releases and usage rights available to it.",
      },
      {
        kind: "paragraph",
        text: "Third-party material remains subject to the rights of its respective owners and licensors.",
      },
      {
        kind: "paragraph",
        text: "No visitor may assume that the presence of a photograph, video, campaign or other asset on this website grants permission to reproduce or commercially use it.",
      },
    ],
  },
  {
    number: "07",
    title: "Copyright, Trademarks and Brand References",
    body: [
      {
        kind: "paragraph",
        text: "Third-party brand names, logos, trademarks, product names and other identifying materials displayed on the website remain the property of their respective owners. They may appear for identification, project reference, portfolio presentation or authorised promotional purposes.",
      },
      {
        kind: "paragraph",
        text: "Their appearance does not automatically imply:",
      },
      {
        kind: "bullet",
        text: "Ownership by ECHOA.",
      },
      {
        kind: "bullet",
        text: "An exclusive partnership.",
      },
      {
        kind: "bullet",
        text: "A formal endorsement.",
      },
      {
        kind: "bullet",
        text: "Sponsorship.",
      },
      {
        kind: "bullet",
        text: "An ongoing contractual relationship.",
      },
      {
        kind: "bullet",
        text: "An authorised representative or agency relationship.",
      },
      {
        kind: "paragraph",
        text: "Any such relationship will be stated only where factually accurate and appropriately authorised.",
      },
    ],
  },
  {
    number: "08",
    title: "Prohibited Use of Website Material",
    body: [
      {
        kind: "paragraph",
        text: "Visitors must not:",
      },
      {
        kind: "bullet",
        text: "Copy, reproduce or commercially exploit protected ECHOA material without permission.",
      },
      {
        kind: "bullet",
        text: "Use ECHOA’s name, logo or identity to create a false association.",
      },
      {
        kind: "bullet",
        text: "Misrepresent themselves as ECHOA, its employees or authorised representatives.",
      },
      {
        kind: "bullet",
        text: "Remove ownership notices or attributions.",
      },
      {
        kind: "bullet",
        text: "Use website material in a fraudulent, misleading, defamatory or unlawful manner.",
      },
      {
        kind: "bullet",
        text: "Scrape or systematically extract protected content or personal information without",
      },
      {
        kind: "paragraph",
        text: "permission or lawful authority.",
      },
      {
        kind: "bullet",
        text: "Attempt unauthorised access to the website, hosting environment or related systems.",
      },
      {
        kind: "bullet",
        text: "Introduce malicious code or interfere with website functionality.",
      },
      {
        kind: "bullet",
        text: "Use ECHOA-owned content to create competing commercial materials or content",
      },
      {
        kind: "paragraph",
        text: "libraries without permission.",
      },
      {
        kind: "bullet",
        text: "Infringe the rights of ECHOA or any third party.",
      },
      {
        kind: "paragraph",
        text: "ECHOA reserves the right to take appropriate action where misuse is identified.",
      },
    ],
  },
  {
    number: "09",
    title: "Enquiries and Communications",
    body: [
      {
        kind: "paragraph",
        text: "Visitors may contact ECHOA through the website, email, telephone, social media or other published communication channels.",
      },
      {
        kind: "paragraph",
        text: "Submitting an enquiry does not:",
      },
      {
        kind: "bullet",
        text: "Establish a client relationship.",
      },
      {
        kind: "bullet",
        text: "Confirm project acceptance.",
      },
      {
        kind: "bullet",
        text: "Reserve production dates.",
      },
      {
        kind: "bullet",
        text: "Guarantee service availability.",
      },
      {
        kind: "bullet",
        text: "Constitute an approved quotation.",
      },
      {
        kind: "bullet",
        text: "Establish a partnership, employment or agency relationship.",
      },
      {
        kind: "bullet",
        text: "Create any obligation for ECHOA to undertake the requested work.",
      },
      {
        kind: "paragraph",
        text: "ECHOA may evaluate, accept, decline or request further information regarding any enquiry.",
      },
      {
        kind: "paragraph",
        text: "All professional commitments must be confirmed through the relevant written proposal, quotation, service agreement or project confirmation.",
      },
      {
        kind: "paragraph",
        text: "Visitors should not submit confidential, sensitive or proprietary information through general enquiry channels unless appropriate arrangements have been agreed.",
      },
    ],
  },
  {
    number: "10",
    title: "Client Engagements and Commercial Terms",
    body: [
      {
        kind: "paragraph",
        text: "All professional services provided by ECHOA are subject to separate written commercial terms.",
      },
      {
        kind: "paragraph",
        text: "Depending on the engagement, these may include a proposal, quotation, statement of work, master service agreement, project agreement or other written confirmation.",
      },
      {
        kind: "paragraph",
        text: "The applicable engagement documents will specify:",
      },
      {
        kind: "bullet",
        text: "Scope of services.",
      },
      {
        kind: "bullet",
        text: "Deliverables.",
      },
      {
        kind: "bullet",
        text: "Project timelines and milestones.",
      },
      {
        kind: "bullet",
        text: "Fees and payment schedules.",
      },
      {
        kind: "bullet",
        text: "Applicable taxes.",
      },
      {
        kind: "bullet",
        text: "Production expenses.",
      },
      {
        kind: "bullet",
        text: "Third-party costs.",
      },
      {
        kind: "bullet",
        text: "Revision limits.",
      },
      {
        kind: "bullet",
        text: "Client responsibilities.",
      },
      {
        kind: "bullet",
        text: "Intellectual property and usage rights.",
      },
      {
        kind: "bullet",
        text: "Cancellation and rescheduling conditions.",
      },
      {
        kind: "bullet",
        text: "Delivery and handover requirements.",
      },
      {
        kind: "bullet",
        text: "Confidentiality obligations.",
      },
      {
        kind: "bullet",
        text: "Termination and dispute-resolution conditions.",
      },
      {
        kind: "paragraph",
        text: "A client engagement will not be considered confirmed merely because a discussion, enquiry or informal proposal has taken place.",
      },
      {
        kind: "paragraph",
        text: "Where a signed or expressly accepted project agreement conflicts with these website Terms, the specific agreement will govern the relevant professional engagement to the extent of the conflict.",
      },
    ],
  },
  {
    number: "11",
    title: "Pricing, Payments and Additional Work",
    body: [
      {
        kind: "paragraph",
        text: "Unless expressly stated otherwise, website service descriptions do not constitute fixed commercial quotations.",
      },
      {
        kind: "paragraph",
        text: "All fees, payment schedules, applicable taxes, production budgets and additional expenses will be confirmed in the relevant commercial documents.",
      },
      {
        kind: "paragraph",
        text: "Work outside an agreed scope may require additional fees and revised timelines.",
      },
      {
        kind: "paragraph",
        text: "No additional charge should be assumed without the applicable approval or contractual basis.",
      },
      {
        kind: "paragraph",
        text: "Payment obligations, late-payment provisions, cancellation charges, refunds and outstanding dues will be governed by the relevant client agreement and invoice terms.",
      },
    ],
  },
  {
    number: "12",
    title: "Creative Work and Project Approvals",
    body: [
      {
        kind: "paragraph",
        text: "Creative direction, concepts, treatments, moodboards, scripts, proposals and other materials developed by ECHOA may contain original creative work and proprietary ideas.",
      },
      {
        kind: "paragraph",
        text: "Unless otherwise agreed in writing, the submission of such materials for evaluation does not transfer ownership or grant permission for independent commercial execution.",
      },
      {
        kind: "paragraph",
        text: "Project-specific approvals, revision limits, production changes and deliverable acceptance will be governed by the relevant engagement documents.",
      },
    ],
  },
  {
    number: "13",
    title: "No Guarantee of Business or Marketing Results",
    body: [
      {
        kind: "paragraph",
        text: "ECHOA provides creative, content and production-related services.",
      },
      {
        kind: "paragraph",
        text: "Unless expressly agreed in a separate written agreement, ECHOA does not guarantee:",
      },
      {
        kind: "bullet",
        text: "Sales or revenue.",
      },
      {
        kind: "bullet",
        text: "Leads or conversions.",
      },
      {
        kind: "bullet",
        text: "Views, impressions or reach.",
      },
      {
        kind: "bullet",
        text: "Follower growth.",
      },
      {
        kind: "bullet",
        text: "Engagement rates.",
      },
      {
        kind: "bullet",
        text: "Virality.",
      },
      {
        kind: "bullet",
        text: "Search rankings.",
      },
      {
        kind: "bullet",
        text: "Algorithmic distribution.",
      },
      {
        kind: "bullet",
        text: "Media coverage.",
      },
      {
        kind: "bullet",
        text: "Specific commercial or business outcomes.",
      },
      {
        kind: "paragraph",
        text: "Such outcomes may depend on factors outside ECHOA’s reasonable control, including market conditions, product quality, pricing, competition, advertising budgets, audience behaviour, platform algorithms, client implementation and external circumstances.",
      },
      {
        kind: "paragraph",
        text: "Any performance targets or reporting obligations must be expressly documented in the applicable agreement.",
      },
      {
        kind: "paragraph",
        text: "14. THIRD-PARTY SERVICES AND PLATFORMS The website may contain links, embeds or references to third-party websites, social media platforms, video-hosting services, payment services, analytics providers or other external services.",
      },
      {
        kind: "paragraph",
        text: "These services are independently operated and may have their own terms, privacy policies, technical requirements and licensing conditions.",
      },
      {
        kind: "paragraph",
        text: "ECHOA does not control all third-party platforms and does not guarantee their availability, accuracy, security or continued operation.",
      },
      {
        kind: "paragraph",
        text: "Visitors access external platforms at their own discretion and subject to their respective terms.",
      },
    ],
  },
  {
    number: "15",
    title: "Website Availability and Security",
    body: [
      {
        kind: "paragraph",
        text: "ECHOA makes reasonable efforts to maintain website accessibility and functionality.",
      },
      {
        kind: "paragraph",
        text: "However, uninterrupted or error-free availability cannot be guaranteed.",
      },
      {
        kind: "paragraph",
        text: "The website may be temporarily unavailable due to maintenance, updates, hosting issues, technical failures, cybersecurity incidents, infrastructure problems or circumstances beyond ECHOA’s reasonable control.",
      },
      {
        kind: "paragraph",
        text: "ECHOA may modify, restrict, suspend or discontinue website features where reasonably necessary.",
      },
    ],
  },
  {
    number: "16",
    title: "Privacy and Personal Information",
    body: [
      {
        kind: "paragraph",
        text: "ECHOA may collect and process personal information submitted through its website and business communication channels for purposes such as:",
      },
      {
        kind: "bullet",
        text: "Responding to enquiries.",
      },
      {
        kind: "bullet",
        text: "Assessing potential projects.",
      },
      {
        kind: "bullet",
        text: "Communicating about services.",
      },
      {
        kind: "bullet",
        text: "Maintaining business records.",
      },
      {
        kind: "bullet",
        text: "Managing client and vendor relationships.",
      },
      {
        kind: "bullet",
        text: "Website administration and security.",
      },
      {
        kind: "bullet",
        text: "Other purposes disclosed in the applicable Privacy Policy or permitted by law.",
      },
      {
        kind: "paragraph",
        text: "The collection, use, storage, disclosure, protection and retention of personal information are addressed in ECHOA’s separate Privacy Policy and governed by applicable law.",
      },
      {
        kind: "paragraph",
        text: "Visitors should review the Privacy Policy for further information regarding their personal information and applicable rights.",
      },
    ],
  },
  {
    number: "17",
    title: "Copyright or Intellectual Property Complaints",
    body: [
      {
        kind: "paragraph",
        text: "ECHOA respects intellectual property rights and expects visitors and collaborators to do the same.",
      },
      {
        kind: "paragraph",
        text: "A person or organisation claiming that material displayed on the website infringes its rights may submit a written complaint to hello@echoa.in.",
      },
      {
        kind: "paragraph",
        text: "The complaint should include:",
      },
      {
        kind: "bullet",
        text: "The claimant’s name and contact details.",
      },
      {
        kind: "bullet",
        text: "Identification of the specific material.",
      },
      {
        kind: "bullet",
        text: "The relevant webpage or URL.",
      },
      {
        kind: "bullet",
        text: "The nature of the claimed right.",
      },
      {
        kind: "bullet",
        text: "The basis of the claim and available supporting documentation.",
      },
      {
        kind: "bullet",
        text: "The specific action requested.",
      },
      {
        kind: "bullet",
        text: "Confirmation that the claimant is authorised to raise the complaint and that the",
      },
      {
        kind: "paragraph",
        text: "information supplied is accurate to the best of their knowledge.",
      },
      {
        kind: "paragraph",
        text: "ECHOA may request additional information, review the complaint, temporarily restrict access to disputed material while reviewing it or take other appropriate action.",
      },
      {
        kind: "paragraph",
        text: "Receipt of a complaint does not automatically establish infringement or constitute an admission of liability.",
      },
      {
        kind: "paragraph",
        text: "ECHOA reserves the right to respond to allegations, seek clarification and assert any applicable legal rights and remedies.",
      },
    ],
  },
  {
    number: "18",
    title: "Confidentiality",
    body: [
      {
        kind: "paragraph",
        text: "General access to this website does not create a confidential or fiduciary relationship between ECHOA and a visitor. Visitors should not submit confidential business information, unreleased campaign material, proprietary concepts or sensitive personal information through general website forms without an appropriate arrangement.",
      },
      {
        kind: "paragraph",
        text: "Any confidentiality obligations undertaken by ECHOA will be governed by a separate written agreement or applicable law.",
      },
    ],
  },
  {
    number: "19",
    title: "Limitation of Liability",
    body: [
      {
        kind: "paragraph",
        text: "To the extent permitted by applicable law, ECHOA will not be responsible for indirect, incidental, special or consequential losses arising from a visitor’s access to or use of the website.",
      },
      {
        kind: "paragraph",
        text: "This may include loss of anticipated profits, business opportunities, goodwill or data, subject to applicable law and the circumstances of the claim.",
      },
      {
        kind: "paragraph",
        text: "Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by law, or for liability that cannot legally be excluded.",
      },
      {
        kind: "paragraph",
        text: "These website provisions do not replace the liability allocation agreed under a separate client, production, vendor or other professional agreement.",
      },
    ],
  },
  {
    number: "20",
    title: "Indemnification",
    body: [
      {
        kind: "paragraph",
        text: "To the extent permitted by applicable law, a visitor who unlawfully misuses the website, infringes protected intellectual property, impersonates ECHOA or uses the website in violation of these Terms may be responsible for losses and reasonable costs directly arising from that conduct.",
      },
      {
        kind: "paragraph",
        text: "Any indemnification obligation is subject to applicable law and the establishment of the relevant responsibility.",
      },
      {
        kind: "paragraph",
        text: "No automatic payment obligation arises merely because an allegation or complaint has been made.",
      },
    ],
  },
  {
    number: "21",
    title: "Force Majeure",
    body: [
      {
        kind: "paragraph",
        text: "ECHOA will not be responsible for a delay or interruption caused by circumstances beyond its reasonable control, including natural disasters, severe weather, public emergencies, government restrictions, infrastructure failures, widespread internet or power outages, third-party service interruptions or comparable events.",
      },
      {
        kind: "paragraph",
        text: "Any project-specific consequences, including rescheduling, additional costs or termination, will be governed by the relevant professional agreement.",
      },
    ],
  },
  {
    number: "22",
    title: "Suspension and Termination of Website Access",
    body: [
      {
        kind: "paragraph",
        text: "ECHOA may restrict or suspend access to the website where reasonably necessary to protect its systems, content, intellectual property, users or business operations, or to address unlawful or abusive use.",
      },
      {
        kind: "paragraph",
        text: "Such action will be proportionate to the circumstances and subject to applicable law.",
      },
    ],
  },
  {
    number: "23",
    title: "Amendments",
    body: [
      {
        kind: "paragraph",
        text: "ECHOA may revise these Terms from time to time to reflect changes in its services, business operations, website, technology or applicable legal requirements.",
      },
      {
        kind: "paragraph",
        text: "The updated version will be published on this website with a revised effective or last-updated date.",
      },
      {
        kind: "paragraph",
        text: "Visitors are encouraged to review the Terms periodically.",
      },
      {
        kind: "paragraph",
        text: "Changes to an existing signed client engagement will be governed by the relevant agreement and applicable law.",
      },
    ],
  },
  {
    number: "24",
    title: "Governing Law and Jurisdiction",
    body: [
      {
        kind: "paragraph",
        text: "These Terms are governed by the laws of India.",
      },
      {
        kind: "paragraph",
        text: "Disputes concerning access to or use of this website will be subject to the jurisdiction of courts competent under applicable Indian law.",
      },
      {
        kind: "paragraph",
        text: "Nothing in these Terms excludes the jurisdiction of a court or authority where jurisdiction is mandatorily provided by law.",
      },
      {
        kind: "paragraph",
        text: "Disputes arising from a separate professional engagement will be governed by the dispute-resolution provisions of the applicable agreement.",
      },
    ],
  },
  {
    number: "25",
    title: "Severability",
    body: [
      {
        kind: "paragraph",
        text: "If any provision of these Terms is held to be invalid, unlawful or unenforceable, the remaining provisions will continue to operate to the extent permitted by law.",
      },
    ],
  },
  {
    number: "26",
    title: "Entire Understanding",
    body: [
      {
        kind: "paragraph",
        text: "These Terms govern access to and use of the ECHOA website.",
      },
      {
        kind: "paragraph",
        text: "They do not replace or override separate written agreements governing client engagements, production services, employment, talent participation, vendor relationships or other commercial arrangements.",
      },
    ],
  },
  {
    number: "27",
    title: "Contact and Legal Notices",
    body: [
      {
        kind: "paragraph",
        text: "For questions, legal notices, intellectual property concerns or other communications relating to these Terms, please contact:",
      },
      {
        kind: "paragraph",
        text: "ECHOA — Brand Content Company",
      },
      {
        kind: "paragraph",
        text: "Website: https://www.echoa.in Email: hello@echoa.in Operating entity: [Insert full legal name] Business address: [Insert official business address]",
      },
    ],
  },
];
