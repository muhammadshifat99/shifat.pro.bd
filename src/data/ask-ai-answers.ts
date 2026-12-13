import { DATA } from "@/data/resume";
import { SERVICES } from "@/data/plain";

export interface AskAnswer {
  id: string;
  prompts: string[];
  keywords: string[];
  answer: string;
  /** Higher wins when keyword scores are otherwise close. */
  priority?: number;
}

const email = DATA.contact.email;
const linkedIn = DATA.contact.social.LinkedIn.url;
const gitHub = DATA.contact.social.GitHub.url;
const services = SERVICES;
const technologies = DATA.skills.filter(
  (skill) => skill.group === "technologies"
);
const technologyCategories = Array.from(
  technologies.reduce((categories, technology) => {
    const category = technology.category ?? "Other";
    categories.set(category, (categories.get(category) ?? 0) + 1);
    return categories;
  }, new Map<string, number>())
);
const featuredProjects = DATA.projects.slice(0, 3);

function serviceDescription(name: string) {
  return services.find((service) => service.name === name)?.description ?? "";
}

export const SUGGESTED_QUESTIONS = [
  { id: "who", label: "Who is Muhammad Shifat?" },
  { id: "services", label: "What services does he offer?" },
  { id: "npc-automators", label: "What is NPC Automators?" },
  { id: "technologies", label: "What technologies does he use?" },
  { id: "projects", label: "What projects has he built?" },
  { id: "contact", label: "How can I contact him?" },
] as const;

export const ASK_ANSWERS: AskAnswer[] = [
  {
    id: "who",
    prompts: [
      "Who is Muhammad Shifat?",
      "Tell me about Shifat",
      "Introduce Muhammad Shifat",
      "What does Shifat do for work?",
      "Give me a short summary of this person",
    ],
    keywords: ["who is", "about shifat", "introduce", "summary", "শিফাত কে", "পরিচয়"],
    answer: DATA.summary.split("\n\n")[0],
  },
  {
    id: "services",
    prompts: [
      "What services does he offer?",
      "How can Shifat help my business?",
      "What kind of work can I hire him for?",
      "What solutions does he provide for companies?",
      "List his services",
    ],
    keywords: ["services", "offer", "help my business", "hire him for", "সেবা", "কী কী কাজ"],
    answer: `Shifat helps business owners and founders replace repetitive manual work with AI-driven systems. His services are:\n${services
      .map((service) => `• ${service.name}`)
      .join("\n")}\nEmail ${email} with what you need.`,
  },
  {
    id: "business-websites",
    prompts: [
      "Can he build a business website?",
      "I need a company website",
      "Do you make websites for small businesses?",
      "Can Shifat create a website that works on phones?",
      "I want customers to find and contact my business online",
    ],
    keywords: ["business website", "company website", "website", "web site", "ওয়েবসাইট", "ওয়েবসাইট", "সাইট বানাতে"],
    answer: `${serviceDescription("Business Websites")} Email ${email} with a little about your business and what the website needs to do.`,
  },
  {
    id: "shop-website",
    prompts: [
      "Can you make a website for my shop?",
      "I run a small store and need people to find us online",
      "My shop needs an online presence",
      "Can customers see my products and contact my store through a website?",
      "I need a website for my retail business",
    ],
    keywords: ["shop website", "store website", "my shop", "my store", "দোকান", "শপ"],
    answer: `Yes — business websites are one of Shifat's services. ${serviceDescription("Business Websites")} Email ${email} with what your shop sells and what customers should be able to do on the site.`,
    priority: 2,
  },
  {
    id: "ecommerce",
    prompts: [
      "Can he build an online store?",
      "I want to sell products online",
      "Do you make ecommerce websites?",
      "Can customers order and pay through my website?",
      "I need an online shop with products",
      "Customers should be able to buy from us without visiting the shop",
    ],
    keywords: ["ecommerce", "e-commerce", "online store", "online shop", "sell online", "অনলাইন শপ", "পণ্য বিক্রি"],
    answer: `Shifat builds business websites and web apps. The exact store features — such as product pages, ordering, or payments — depend on the scope, so email ${email} with what you sell and how customers should buy from you.`,
    priority: 3,
  },
  {
    id: "landing-page",
    prompts: [
      "Can he make a landing page?",
      "I need one page to promote my product",
      "Can you build a page for an offer or campaign?",
      "I need a simple page where visitors can contact me",
    ],
    keywords: ["landing page", "campaign page", "product page", "ল্যান্ডিং পেজ"],
    answer:
      "Shifat's freelance work includes landing pages as well as fuller websites and web apps. Email " +
      email +
      " with the offer, who it is for, and what visitors should do next.",
  },
  {
    id: "website-redesign",
    prompts: [
      "Can he improve my existing website?",
      "My current website looks old and needs a redesign",
      "Can you fix or rebuild our company site?",
      "Our website is slow and hard to use on phones",
      "I already have a website but it needs work",
    ],
    keywords: ["redesign", "existing website", "improve my website", "rebuild", "পুরনো ওয়েবসাইট", "ওয়েবসাইট ঠিক"],
    answer: `Shifat builds websites and web apps end to end, from scoping and implementation to deployment. Email ${email} with your current website link and what is not working, so he can understand the scope first.`,
  },
  {
    id: "ai-agents",
    prompts: [
      "Can he build a custom AI agent?",
      "I need an AI assistant for my business",
      "Can a chatbot answer common customer questions?",
      "I want AI to sort messages and prepare replies",
      "Can AI help my team respond to customers faster?",
      "Can an assistant draft responses that staff check before sending?",
    ],
    keywords: ["ai agent", "chatbot", "ai assistant", "customer questions", "চ্যাটবট", "এআই এজেন্ট"],
    answer: `${serviceDescription("Custom AI Agents")} Email ${email} with the questions or messages your team handles most often.`,
  },
  {
    id: "customer-messages",
    prompts: [
      "We get too many customer messages to answer manually",
      "Can replies to common questions be automated?",
      "My team spends hours answering the same questions",
      "Can AI prepare customer replies for us to approve?",
      "Customers wait too long for simple answers",
    ],
    keywords: ["customer messages", "common questions", "same questions", "prepare replies", "মেসেজের উত্তর", "কাস্টমারের প্রশ্ন"],
    answer: `${serviceDescription("Custom AI Agents")} Email ${email} with examples of the questions your customers ask most.`,
    priority: 2,
  },
  {
    id: "workflow-automation",
    prompts: [
      "Can he automate our manual workflow?",
      "We copy data and send follow-ups by hand",
      "I want repetitive office tasks to happen automatically",
      "Can records update themselves instead of staff typing everything?",
      "How can automation save my team time?",
    ],
    keywords: ["workflow", "automation", "manual tasks", "follow-ups", "follow ups", "অটোমেশন", "ম্যানুয়াল কাজ"],
    answer: `${serviceDescription("Workflow Automation")} Email ${email} with the manual task that takes your team the most time.`,
  },
  {
    id: "automation-examples",
    prompts: [
      "What are examples of business automation?",
      "What repetitive work can be automated?",
      "Give me automation ideas for a small business",
      "Which daily tasks can a system handle by itself?",
    ],
    keywords: ["automation examples", "automation ideas", "repetitive work", "কী কী অটোমেশন"],
    answer:
      "Examples from Shifat's services include answering common customer questions, sorting messages, preparing replies for approval, sending follow-ups, copying data, and updating records automatically. Email " +
      email +
      " with one task your team repeats every day.",
  },
  {
    id: "ai-integration",
    prompts: [
      "Can AI be added to tools we already use?",
      "I do not want to replace our current system",
      "Can our existing website or inbox get AI features?",
      "How does AI integration work?",
      "Can Shifat connect AI with our business software?",
      "Our current tools are fine, they just need to be smarter",
    ],
    keywords: ["ai integration", "existing tools", "current system", "connect ai", "এআই ইন্টিগ্রেশন"],
    answer: `${serviceDescription("AI Integration")} Email ${email} with the tools your team already uses.`,
  },
  {
    id: "dashboards",
    prompts: [
      "Can he build an internal dashboard?",
      "I need one screen for orders and customers",
      "Our reports are scattered across chats and spreadsheets",
      "Can I see daily business activity in one place?",
      "I need a dashboard for my team",
      "I want one place to see how the company is performing",
    ],
    keywords: ["dashboard", "reports", "orders and customers", "daily activity", "ড্যাশবোর্ড", "রিপোর্ট"],
    answer: `${serviceDescription("Internal Dashboards")} Email ${email} with the numbers or activity you need to see in one place.`,
  },
  {
    id: "digital-marketing",
    prompts: [
      "Does he offer digital marketing?",
      "Can Shifat help more customers find my business?",
      "I need help with brand and content marketing",
      "How can he help with demand generation?",
      "Can he market our products online?",
    ],
    keywords: ["digital marketing", "marketing", "brand", "content", "demand generation", "মার্কেটিং"],
    answer: `${serviceDescription("Digital Marketing")} Email ${email} with what you sell and who you want to reach.`,
  },
  {
    id: "seo-growth",
    prompts: [
      "Can he help my website rank on Google?",
      "I need more traffic from search",
      "Does Shifat do SEO?",
      "How can customers discover us online?",
    ],
    keywords: ["seo", "google ranking", "rank on google", "search traffic", "গুগলে", "এসইও"],
    answer:
      "Digital marketing is one of Shifat's services, covering brand, content, and demand generation. No ranking result is promised on this portfolio. Email " +
      email +
      " with your website and the customers you want to reach.",
  },
  {
    id: "pricing",
    prompts: [
      "How much does it cost?",
      "What is Shifat's price for a website?",
      "Can I get a quote for my project?",
      "What are his rates or charges?",
      "I need to know the budget before starting",
      "What would a website for my company set me back?",
      "How much would you charge for this work?",
    ],
    keywords: ["price", "pricing", "cost", "quote", "rate", "charge", "budget", "fee", "দাম", "খরচ", "কত টাকা", "বাজেট"],
    answer: `Pricing isn't listed on this portfolio because it depends on the project scope. Email Shifat at ${email} with what you need, and he can understand the scope first.`,
    priority: 5,
  },
  {
    id: "timeline",
    prompts: [
      "How long will my project take?",
      "When can the website be finished?",
      "What is the delivery timeline?",
      "How fast can he build it?",
      "I have a deadline for this work",
    ],
    keywords: ["timeline", "how long", "deadline", "delivery time", "কতদিন", "কত দিন", "সময় লাগবে"],
    answer: `A timeline isn't listed on this portfolio because it depends on the scope. Email ${email} with what you need and any deadline you have, so Shifat can judge the work properly.`,
    priority: 4,
  },
  {
    id: "process",
    prompts: [
      "How does working with Shifat go?",
      "What is the process for starting a project?",
      "What happens after I email him?",
      "How do we begin working together?",
      "What are the steps from idea to launch?",
    ],
    keywords: ["process", "how does working", "working together", "steps", "কীভাবে কাজ", "কাজের প্রসেস"],
    answer:
      "Start by emailing Shifat what your business needs. From there, the work is scoped first, then implemented and deployed — his freelance work is described as end to end: scoping, implementation, and deployment. Email " +
      email +
      " to begin.",
  },
  {
    id: "start-project",
    prompts: [
      "What information should I send to start?",
      "How do I describe my project to Shifat?",
      "What should I include in my first email?",
      "I want to start a project, what do you need from me?",
    ],
    keywords: ["start a project", "first email", "information should i send", "describe my project", "প্রজেক্ট শুরু"],
    answer:
      "In your first email, say what your business does, what you want built or automated, who will use it, and any current website or tools you already have. Send it to " +
      email +
      ".",
  },
  {
    id: "support-maintenance",
    prompts: [
      "Does he provide support after launch?",
      "Who maintains the website after it is built?",
      "Can he help with updates and fixes later?",
      "Is ongoing maintenance available?",
      "What happens if something breaks after delivery?",
    ],
    keywords: ["support", "maintenance", "after launch", "updates", "fixes", "সাপোর্ট", "মেইনটেন্যান্স"],
    answer:
      "Ongoing support and maintenance terms aren't listed on this portfolio, so they need to be agreed for your project. Email " +
      email +
      " with what you need built and the kind of help you expect after launch.",
  },
  {
    id: "revisions",
    prompts: [
      "Can I request changes during the project?",
      "How many revisions are included?",
      "What if I want something changed after seeing it?",
      "Can we adjust the design or features?",
    ],
    keywords: ["revision", "revisions", "changes", "adjust", "পরিবর্তন", "রিভিশন"],
    answer:
      "Revision terms aren't listed on this portfolio; they depend on the agreed scope. Email " +
      email +
      " with what you need, and discuss feedback and changes before the work starts.",
  },
  {
    id: "technologies",
    prompts: [
      "What technologies does he use?",
      "What is Shifat's tech stack?",
      "Which programming languages and frameworks does he know?",
      "Which programming tools are in his toolbox?",
      "What software tools and languages does he use?",
      "What tools does he work with?",
      "How many technologies are in his stack?",
    ],
    keywords: ["technologies", "tech stack", "programming languages", "frameworks", "tools", "টেকনোলজি", "স্কিল"],
    answer: `Shifat works primarily with TypeScript, React, and Next.js. His listed stack has ${technologies.length} technologies across ${technologyCategories.length} areas: ${technologyCategories
      .map(([category, count]) => `${category} (${count})`)
      .join(", ")}.`,
  },
  {
    id: "specific-technology",
    prompts: [
      "Does he know React and Next.js?",
      "Can he work with TypeScript?",
      "Does Shifat use WordPress?",
      "What frontend tools does he use?",
      "Can he build with modern JavaScript frameworks?",
    ],
    keywords: ["react", "next.js", "typescript", "wordpress", "javascript", "frontend"],
    answer:
      "Yes — Shifat works primarily with TypeScript, React, and Next.js. His wider listed stack also includes tools such as WordPress, Node.js, PostgreSQL, Supabase, React Native, Python, Docker, Cloudflare, and Figma.",
  },
  {
    id: "projects",
    prompts: [
      "What projects has he built?",
      "Show me examples of Shifat's work",
      "What is in his portfolio?",
      "Which websites or products has he worked on?",
      "How many projects has he done?",
      "Show me work he has already shipped",
      "What previous work can I look at?",
      "Can I see examples of completed work?",
    ],
    keywords: ["projects", "portfolio", "examples of work", "built", "প্রজেক্ট", "কাজের উদাহরণ"],
    answer: `The portfolio features these projects, from 7+ projects in total:\n${featuredProjects
      .map((project) => `• ${project.title} — ${project.description}`)
      .join("\n")}`,
  },
  {
    id: "npc-project",
    prompts: [
      "Tell me about the NPC Automators project",
      "What did he build for NPC Automators?",
      "What is the NPC Automators website project?",
    ],
    keywords: ["npc automators project", "npc project"],
    answer:
      "NPC Automators is featured as a project for custom software, websites, and AI automation for startups and businesses — The A to Z Tech Guardian for Businesses. Shifat is also its Chief Marketing Officer (CMO).",
    priority: 3,
  },
  {
    id: "poro-webzine",
    prompts: [
      "What is Poro Webzine?",
      "Tell me about the Bengali webzine project",
      "What did Shifat build for Poro?",
    ],
    keywords: ["poro", "webzine", "পড়ো", "ওয়েবজিন"],
    answer:
      "Poro Webzine is a featured project: a Bengali literary webzine — সুরভিত ঐতিহ্যের সন্ধানে.",
  },
  {
    id: "health-beauty-line",
    prompts: [
      "What is Health Beauty Line?",
      "Tell me about the health and beauty website",
      "What skincare or wellness project has he built?",
    ],
    keywords: ["health beauty line", "health beauty", "skincare", "wellness", "হেলথ বিউটি"],
    answer:
      "Health Beauty Line is a featured live project: science-backed skincare and wellness, with evidence-informed guides to sleep, gut health, clean skincare, and calm home design.",
  },
  {
    id: "npc-automators",
    prompts: [
      "What is NPC Automators?",
      "Tell me about the agency Shifat works with",
      "What does NPC Automators do?",
      "Who are NPC Automators' customers?",
      "What is Shifat's role at NPC?",
    ],
    keywords: ["npc automators", "npc", "agency", "এনপিসি"],
    answer:
      "NPC Automators is an AI automation agency based in Bangladesh — The A to Z Tech Guardian for Businesses. It builds AI agents, workflow automation, AI integrations, custom automation systems, and internal dashboards for business owners, founders, and SMEs. Shifat is its Chief Marketing Officer (CMO).",
    priority: 4,
  },
  {
    id: "hire-who",
    prompts: [
      "Should I hire Shifat or NPC Automators?",
      "Who would I be working with?",
      "Is this Shifat personally or his agency?",
      "Can I hire him directly as a freelancer?",
    ],
    keywords: ["hire shifat or npc", "working with", "directly", "freelancer", "কাকে হায়ার"],
    answer:
      "Shifat works as a freelance web developer and is also Chief Marketing Officer at NPC Automators. Email him at " +
      email +
      " and describe what you need, so the right way to work together can be discussed.",
  },
  {
    id: "experience",
    prompts: [
      "What is Shifat's experience?",
      "How long has he been working?",
      "What jobs has he had?",
      "Tell me about his career background",
      "When did he start freelancing?",
    ],
    keywords: ["experience", "career", "background", "since when", "অভিজ্ঞতা", "কত বছর"],
    answer:
      "Shifat has worked as a freelance web developer since 2020, building websites and web apps end to end. He is also Chief Marketing Officer at NPC Automators (2026–Present), leading brand, content, and demand generation.",
  },
  {
    id: "availability",
    prompts: [
      "Is Shifat available for work?",
      "Can I hire him now?",
      "Is he open to new projects?",
      "Does he have time for a new client?",
      "Is he free to take on a new project?",
    ],
    keywords: ["available", "availability", "open to", "new projects", "available for work", "কাজ নিতে পারবে"],
    answer:
      "This portfolio currently shows Shifat as available for work. Email " +
      email +
      " with what you need so he can look at the scope.",
  },
  {
    id: "location-remote",
    prompts: [
      "Where is Shifat based?",
      "Does he work remotely?",
      "Can he work with clients outside Bangladesh?",
      "Which country is he in?",
      "Do I need to meet him in person?",
      "We are overseas, can the work be done online?",
    ],
    keywords: ["where", "location", "based", "remote", "bangladesh", "country", "কোথায় থাকে", "রিমোট"],
    answer:
      "Shifat is based in Bangladesh, and his freelance work is listed as Bangladesh (Remote). You can start by emailing " +
      email +
      ".",
  },
  {
    id: "contact",
    prompts: [
      "How can I contact him?",
      "What is Shifat's email address?",
      "How do I reach Muhammad Shifat?",
      "Where can I message him about a project?",
      "I want to talk to Shifat",
    ],
    keywords: ["contact", "email address", "reach", "message him", "যোগাযোগ", "ইমেইল"],
    answer: `You can email Shifat at ${email}, connect on LinkedIn (${linkedIn}), or find him on GitHub (${gitHub}).`,
    priority: 5,
  },
  {
    id: "social-links",
    prompts: [
      "Where can I find Shifat on social media?",
      "What is his LinkedIn profile?",
      "What is his GitHub account?",
      "Give me his social links",
    ],
    keywords: ["linkedin", "github", "social media", "social links", "লিংকডইন", "গিটহাব"],
    answer: `You can find Shifat on LinkedIn (${linkedIn}) and GitHub (${gitHub}). For a project, email ${email}.`,
  },
  {
    id: "languages",
    prompts: [
      "Which languages can I communicate in?",
      "Can I write to him in Bangla?",
      "Does Shifat speak English?",
      "Can we discuss the project in Bengali?",
    ],
    keywords: ["language", "bangla", "bengali", "english", "বাংলায়", "ইংরেজি"],
    answer:
      "You can write to Shifat in English or Bangla. Email " +
      email +
      " in whichever language is easier for you.",
  },
  {
    id: "small-business-fit",
    prompts: [
      "Is this suitable for a small business?",
      "I run a small company, can he help us?",
      "Does Shifat work with founders and SMEs?",
      "We are not a big company, is that okay?",
    ],
    keywords: ["small business", "sme", "founder", "small company", "ছোট ব্যবসা"],
    answer:
      "Yes — Shifat's work is aimed at business owners, founders, and SMEs who want websites, AI, and automation without adding more manual work. Email " +
      email +
      " with what your business needs.",
  },
  {
    id: "response-time",
    prompts: [
      "How quickly will he reply?",
      "When will Shifat respond to my email?",
      "What is his response time?",
    ],
    keywords: ["reply", "respond", "response time", "উত্তর দেবে", "রিপ্লাই"],
    answer:
      "A reply time isn't listed on this portfolio. Email " +
      email +
      " with your project details so Shifat has everything he needs to respond.",
  },
  {
    id: "payment",
    prompts: [
      "How do I pay Shifat?",
      "What payment methods does he accept?",
      "Do I pay before the work starts?",
      "Can I pay in installments?",
    ],
    keywords: ["pay", "payment", "installments", "পেমেন্ট", "টাকা পাঠাবো"],
    answer:
      "Payment methods and terms aren't listed on this portfolio. Email " +
      email +
      " with your project, and discuss payment terms with Shifat directly.",
  },
  {
    id: "meeting-call",
    prompts: [
      "Can I book a call with Shifat?",
      "Can we have a meeting to discuss my project?",
      "Does he offer a consultation call?",
    ],
    keywords: ["call", "meeting", "consultation", "কল", "মিটিং"],
    answer:
      "Start by emailing " +
      email +
      " with what you need. A call or meeting can be discussed from there.",
  },
  {
    id: "education",
    prompts: [
      "What is Shifat's education?",
      "Where did he study?",
      "What degree does he have?",
    ],
    keywords: ["education", "study", "degree", "university", "শিক্ষা", "পড়াশোনা"],
    answer:
      "Education details aren't listed on this portfolio. For his work, the portfolio lists freelance web development since 2020 and his CMO role at NPC Automators.",
  },
  {
    id: "greeting",
    prompts: ["Hello", "Hi there", "Assalamu alaikum", "Good morning"],
    keywords: ["hello", "hi", "hey", "assalamu", "সালাম", "আসসালামু"],
    answer:
      "Hello! Ask me about Shifat's work, services, technology stack, projects, or how to contact him.",
    priority: 1,
  },
  {
    id: "thanks",
    prompts: ["Thank you", "Thanks for the information", "That helps, thanks"],
    keywords: ["thank", "thanks", "ধন্যবাদ"],
    answer:
      "You're welcome. If you have a project in mind, email Shifat at " +
      email +
      ".",
  },
];

export const ASK_FALLBACK =
  `I don't have that detail in the information on this portfolio. Try asking about Shifat's services, stack, projects, experience, or contact details — or email him at ${email}.`;

export function answerById(id: string) {
  return ASK_ANSWERS.find((entry) => entry.id === id)?.answer ?? ASK_FALLBACK;
}
