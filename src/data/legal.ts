// Text for /legal and the footer links. DRAFT: needs a legal adviser's check before launch.
export type LegalSection = {
  id: string;
  title: string;
  intro?: string;
  blocks: { h: string; p?: string; list?: string[] }[];
};

const MAIL = "contactus@hireginie.com";

export const LEGAL: LegalSection[] = [
  {
    id: "privacy",
    title: "Privacy Policy",
    intro: "This policy explains what Hireginie Talent Cloud Pvt Ltd collects through this website, why, and the choices you have.",
    blocks: [
      {
        h: "What we collect",
        list: [
          "Companies: name, work email, company, phone and details of the roles you want to fill.",
          "Job seekers and applicants: name, email, phone, role details, any profile link you share and your CV.",
          "Basic technical records, such as your internet address, which our hosting and database providers keep to run and protect the website.",
        ],
      },
      {
        h: "How we use it",
        list: [
          "To reply to your enquiry.",
          "To consider you for roles, programs or a position at Hireginie.",
          "To share your profile with an employer for a role you are being considered for.",
          "To keep the website secure and to meet legal duties.",
        ],
      },
      { h: "Who can see it", p: "Our authorised team members, and the service providers that host the website and database. We do not sell your personal information." },
      { h: "Cookies and other services", p: "We do not use advertising cookies. A sign in cookie is used only by our website administrators. The contact page shows a Google map and our pages load fonts from an outside service, and those providers may receive technical details such as your internet address." },
      { h: "How long we keep it", p: "We keep your details only as long as they are needed for the reason you shared them, or as the law requires." },
      { h: "Your choices", p: `You can ask to see, correct or delete your information, or withdraw your consent, by writing to ${MAIL}. You can use the same address to raise a complaint about how your data is handled.` },
      { h: "Changes", p: "We may update this policy. The latest version is always on this page." },
    ],
  },
  {
    id: "terms",
    title: "Terms of Use",
    intro: "By using this website you agree to these terms.",
    blocks: [
      { h: "Use of the website", p: "Use the website lawfully. Do not try to break into it, overload it, copy it in bulk or upload harmful files." },
      { h: "Information you send", p: "Make sure the details and documents you send are true, belong to you or you have permission to share them." },
      { h: "No guarantee", p: "The content is general information. Sending a form or CV does not guarantee a job, a placement, a program seat or a service. Services to companies are governed by a separate written agreement." },
      { h: "Our content", p: "The Hireginie name, logo, text and design belong to Hireginie Talent Cloud Pvt Ltd or their owners and may not be used without permission. Client names and logos belong to their owners." },
      { h: "Other websites", p: "Links and embedded services from other companies are outside our control." },
      { h: "Liability and law", p: "To the extent the law allows, we are not responsible for loss caused by relying on the website or by it being unavailable. These terms follow the laws of India." },
    ],
  },
  {
    id: "faqs",
    title: "FAQs",
    blocks: [
      { h: "Which roles do you hire for?", p: "IT and non-IT roles, from leadership search to volume hiring, for startups and enterprises across India." },
      { h: "How does a company get started?", p: "Open the Contact page, choose I want to hire and share your requirement. Our team replies within one working day." },
      { h: "How do I apply for a job?", p: "Open the Contact page, choose I want a job and upload your CV as a PDF or Word file of up to 5 MB." },
      { h: "Will I hear back after sending my CV?", p: "If your profile matches a role we are working on, someone from our team will contact you." },
      { h: "Who can join the Beyond Bias Program?", p: "Women returning after a career break, homemakers, freshers and specially abled people. It is three months of free training and certification, followed by remote work as a Talent Partner." },
      { h: "What is the Accelerator Program?", p: "Remote training and a paid internship in talent acquisition, with a full time remote job offer for those who meet the targets." },
      { h: "How can I have my details removed?", p: `Write to ${MAIL} from the email address you used.` },
    ],
  },
  {
    id: "security",
    title: "Security Advice",
    intro: "Fraudsters sometimes pretend to be recruiters. Please stay alert.",
    blocks: [
      {
        h: "Check before you act",
        list: [
          "Our email addresses end in @hireginie.com. Look carefully at the spelling.",
          "Never share passwords, one time codes, card details or bank PINs with anyone claiming to hire for us.",
          "Be careful of anyone asking for money for a job offer in our name. Check with us first.",
          "Do not open unexpected attachments or links that claim to come from us.",
        ],
      },
      { h: "Report it", p: `If something looks wrong, call +91 94150 88702 or write to ${MAIL}. If you have lost money, also report it to the police or the national cyber crime helpline 1930.` },
    ],
  },
  {
    id: "eeo",
    title: "Equal Opportunity Statement",
    blocks: [
      { h: "Our commitment", p: "Hireginie considers every candidate on skills, experience and fit for the role. We do not discriminate on the basis of gender, age, disability, religion, caste, race, marital status, pregnancy, sexual orientation, gender identity or any other characteristic protected by law." },
      { h: "Career breaks and access", p: "A career break is not held against anyone. If you need an adjustment to take part in our hiring process or programs, tell us and we will try to help." },
      { h: "Raising a concern", p: `Write to ${MAIL}. Concerns are handled in confidence.` },
    ],
  },
];
