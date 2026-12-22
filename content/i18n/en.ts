import type { Dictionary } from "./types";
import { formatCarePlanStartingPrice, formatAdditionalStartingPrice, formatWebsiteStartingPrice } from "@/content/pricing";

const landingStartingPrice = formatWebsiteStartingPrice("landing-page", "en");
const businessStartingPrice = formatWebsiteStartingPrice("business-website", "en");
const advancedStartingPrice = formatWebsiteStartingPrice("advanced-website", "en");
const ecommerceStartingPrice = formatWebsiteStartingPrice("ecommerce", "en");

const hostingStartingPrice = formatCarePlanStartingPrice("hosting","en");
const basicCareStartingPrice = formatCarePlanStartingPrice("basic-care","en");
const businessCareStartingPrice = formatCarePlanStartingPrice("business-care","en");

const redesignStartingPrice = formatAdditionalStartingPrice("redesign","en");
const seoStartingPrice = formatAdditionalStartingPrice("seo","en");
const performanceStartingPrice = formatAdditionalStartingPrice("performance","en");
const aiStartingPrice = formatAdditionalStartingPrice("ai-chatbot","en");

const en = {
  navigation: {
    privacy: "Privacy policy",
    terms: "Terms of use",
    home: "Home", portfolio: "Portfolio", services: "Services",
    blog: "Blog", about: "About me", contact: "Contact", pricing: "Pricing",
  },
  accessibility: {
    skipLink: "Skip to content",
    homeLink: "NMark Designs - home",
    mainNavigation: "Main navigation",
    mobileNavigation: "Mobile navigation",
    footerNavigation: "Footer navigation",
    menu: "Main menu",
    backToTop: "Back to top",
    languageNavigation: "Site language",
    languageLabels: { sr: "Srpski - Serbian", en: "English" },
  },
  actions: {
    quote: "Request a quote",
    contact: "Get in touch",
    allProjects: "All projects",
    viewProject: "View project",
  },
  footer: {
    label: "NMarkDesigns footer",
    socialLabel: "NMarkDesigns on social media",
    portfolioLabel: "Portfolio / Projects",
    description: "Professional websites for small businesses, freelancers, and local brands. A focus on modern design, speed, and essential SEO helps your website truly work for you.",
    quickLinks: "Quick links",
    contact: "Contact",
    copyright: "All Rights Reserved",
  },
  portfolio: {
    metadata: {
      title: "Portfolio - selected website projects",
      description: "Explore the NMark Designs website portfolio, with project screenshots, client details, tools used and links to the published client websites.",
    },
    intro: {
      eyebrow: "Selected work",
      title: "Portfolio",
      description: "Websites for different industries and different needs. Each project reflects my approach to design and the individual needs of the client.",
    },
    allProjects: "All projects",
    defaultCategory: "Website",
    contentNeeded: {
      category: "Project category needs to be added.",
      description: "Project description needs to be added.",
      screenshot: "Project screenshot needs to be added.",
      website: "Website URL needs to be added.",
    },
    contactTitle: "Let's talk about your website",
    visitWebsite: "Visit website",
    viewCaseStudy: "View project",
    visitLiveWebsite: "Visit live website",
    caseStudyBadge: "Project details",
    opensNewTab: "opens in a new tab",
    historicalProject: "Archival / delivered project",
    liveProject: "Live website",
  },
  blog: {
    metadata: {
      title: "Blog - practical website advice for local businesses",
      description: "Useful articles on improving website structure, mobile usability, SEO foundations, and enquiries for local businesses.",
    },
    intro: {
      eyebrow: "Blog",
      title: "Practical website advice that supports more enquiries",
      description: "Articles for small and local businesses that want a clearer website, stronger mobile experience, and more calls, messages, or bookings.",
    },
    readArticle: "Read article",
    readTime: "min read",
    publishedOn: "Published",
    empty: "More articles coming soon.",
    cta: {
      eyebrow: "Free website check",
      title: "Send your website and get 3 practical improvements",
      description: "If you want a fast, actionable next step, send your URL and I will point out what can improve mobile usability, trust, and enquiries first.",
      label: "Request a free website review",
    },
  },
  services: {
    metadata: {
      title: "Web Design and Website Development Services",
      description: "NMark Designs services include website design, development, responsive websites, SEO foundations, performance optimization, online stores and maintenance.",
    },
    intro: {
      eyebrow: "Services",
      title: "Website creation, custom development, and technical support",
      description: "From high-performance marketing websites and WooCommerce stores to custom web applications and ongoing technical care. Transparent pricing, modern code, and direct collaboration with the developer.",
      primaryAction: "Request a quote",
      secondaryAction: "View pricing",
    },
    overview: {
      eyebrow: "What I do",
      title: "Services shaped around real project needs",
      description: "Each project starts with what the website needs to achieve. Structure, design, development, and support are then planned around that goal.",
      items: [
        {
          id: "websites",
          title: "Website creation",
          description: "Landing pages, business, and advanced presentation websites tailored to your goals, fast on mobile, and structured for conversion.",
        },
        {
          id: "commerce",
          title: "Online stores (E-commerce)",
          description: "WooCommerce storefronts with organized product catalogs, secure checkout, and tailored customer ordering workflows.",
        },
        {
          id: "development",
          title: "Custom web applications",
          description: "Purpose-built software engineering in React and Next.js: client portals, internal business tools, dashboards, and API integrations.",
        },
        {
          id: "design",
          title: "Web design and redesign",
          description: "Visual and architectural refreshes for existing websites that need modern aesthetics, mobile responsiveness, and greater offer clarity.",
        },
        {
          id: "optimization",
          title: "SEO foundations, speed, and AI",
          description: "Technical SEO audits, Core Web Vitals optimization, semantic architecture, and custom AI chatbot assistants for your business.",
        },
        {
          id: "maintenance",
          title: "Hosting and maintenance",
          description: "Managed hosting and monthly Basic Care and Business Care plans for updates, basic security checks, and backup verification where supported, within the agreed scope.",
        },
      ],
    },
    details: {
      eyebrow: "In detail",
      title: "What each service means in practice",
      description: "No unnecessary jargon: the goal is to understand what is included, when you need it, and how it helps your business succeed.",
      includeLabel: "Can include",
      caseStudyLabel: "View project",
      pricingLinkPrefix: "Starting from",
      items: [
        {
          id: "website-build",
          title: "Website creation",
          description: "I build modern marketing, business, and advanced websites that showcase your services, communicate your value clearly, and turn visitors into inquiries.",
          when: "This is the right fit when launching a new business or when your current website no longer reflects your professional standards.",
          includes: [
            "Landing Page, Business Website, or Advanced Website tiers",
            "responsive layouts for phones, tablets, and computers",
            "clean engineering without bloated generic templates",
            "conversion-focused contact forms and clear calls to action",
          ],
          startingPrice: `From ${landingStartingPrice}`,
          pricingAnchor: "packages",
        },
        {
          id: "ecommerce",
          title: "Online stores (E-commerce)",
          description: "I develop reliable WooCommerce stores tailored to shoppers, with structured product catalogs, logical categories, and dependable checkout.",
          when: "Ideal for merchants and brands looking to sell products online with complete ownership of their store and customer data.",
          includes: [
            "WooCommerce platform setup and tailored configuration",
            "responsive storefront design optimized for easy buying",
            "configured cart, categories, and agreed payment gateway",
            "e-commerce SEO baseline and checkout flow testing",
          ],
          startingPrice: `From ${ecommerceStartingPrice}`,
          pricingAnchor: "packages",
        },
        {
          id: "development-options",
          title: "Custom web applications",
          description: "When off-the-shelf platforms and WordPress templates cannot support your business operations. I build custom web software from scratch in Next.js and TypeScript.",
          when: "Essential when you need internal tools, authenticated client portals, booking systems, dashboards, or complex third-party API integrations.",
          includes: [
            "custom high-performance Next.js and React frontend",
            "custom dashboards, client portals, and administrative tools",
            "API integrations and business workflow automation",
            "clean, modular codebase built for long-term scalability",
          ],
          startingPrice: "Custom quote",
          pricingAnchor: "custom-development",
        },
        {
          id: "design-ux",
          title: "Web design and redesign",
          description: "I treat design as a strategic tool, not decoration: helping visitors quickly understand your offer, trust your brand, and take the next step. Covers new design or full site redesigns.",
          when: "Important when you have great products or services, but the existing website looks outdated, cluttered, or difficult to use on phones.",
          includes: [
            "visual modernization and responsive layout restructuring",
            "brand identity alignment and cohesive typography",
            "clear visual hierarchy and frictionless section flow",
            "mobile user experience optimization and touch target polish",
          ],
          startingPrice: redesignStartingPrice,
          pricingAnchor: "additional-services",
        },
        {
          id: "seo-performance",
          title: "SEO, speed optimization, and AI",
          description: "I put solid technical foundations in place for search engines and users: semantic HTML, Core Web Vitals speed, lean code, and practical AI assistants.",
          when: "Needed when you want stable Google indexability, lightning-fast load times, or a tailored AI chatbot to assist website visitors.",
          includes: [
            "technical SEO audits and indexability verification",
            "Core Web Vitals speed optimization and asset compression",
            "semantic metadata, Open Graph, and JSON-LD structured data",
            "custom AI chatbot integration trained on business FAQs",
          ],
          startingPrice: performanceStartingPrice,
          pricingAnchor: "additional-services",
        },
        {
          id: "maintenance-support",
          title: "Hosting and maintenance",
          description: "Hosting and maintenance are agreed separately. Basic Care covers core technical care; Business Care adds minor content changes and priority request handling.",
          when: "Useful when you want a dependable partner to oversee website health, security updates, and backups without being locked into rigid contracts.",
          includes: [
            "Managed hosting with SSL certificates and uptime monitoring",
            "regular CMS and plugin updates with security checks",
            "backup verification where supported by the existing setup",
            "minor content changes, performance checks, and priority request handling through Business Care",
          ],
          startingPrice: basicCareStartingPrice,
          pricingAnchor: "maintenance",
        },
      ],
    },
    audience: {
      eyebrow: "Who it is for",
      title: "For businesses that need a clear, reliable online presence",
      description: "I usually work with clients whose website needs to explain a service, present work, make contact easier, or support sales.",
      items: [
        "small businesses and local brands",
        "entrepreneurs and freelancers",
        "organizations and schools",
        "service-based businesses",
        "brands that need a redesign or modernization",
      ],
    },
    process: {
      eyebrow: "Transparent process",
      title: "How collaboration works",
      description: "Working directly with the developer guarantees clear communication in every phase, predictable milestones without middlemen, and no surprises.",
      items: [
        {
          id: "inquiry",
          title: "Initial inquiry",
          description: "Send me key details about your business, website goals, and expectations through the contact form.",
        },
        {
          id: "scope",
          title: "Requirements and scope",
          description: "Together, we define the structure, pages, features, and technical stack that make sense for your project.",
        },
        {
          id: "proposal",
          title: "Proposal and quote",
          description: "You receive a clear specification and transparent quote outlining pricing and expected milestones.",
        },
        {
          id: "deposit",
          title: "50% initial deposit",
          description: "Once agreed and the 50% deposit is paid, design and technical development begin.",
        },
        {
          id: "build",
          title: "Design and development",
          description: "I craft custom designs, develop fast and clean code, optimize for mobile screens, and test all features.",
        },
        {
          id: "handover",
          title: "Review, remaining 50%, and launch",
          description: "After final review and the remaining 50% payment, the website goes live and you take full ownership.",
        },
      ],
    },
    principles: {
      eyebrow: "Working standard",
      title: "What I consider on every project",
      description: "These are not decorative promises. They are practical criteria that affect how useful, fast, and maintainable the website is.",
      items: [
        {
          id: "responsive",
          title: "Responsive design",
          description: "The website should be readable and usable on phones, tablets, laptops, and larger screens.",
        },
        {
          id: "structure",
          title: "Clear structure",
          description: "Navigation, headings, sections, and internal links should help both users and search engines.",
        },
        {
          id: "performance",
          title: "Performance",
          description: "Images, code, and layout are planned so pages stay fast and stable.",
        },
        {
          id: "maintainability",
          title: "Maintainability",
          description: "The website should be possible to update and improve without unnecessary technical clutter.",
        },
      ],
    },
    proof: {
      eyebrow: "Portfolio",
      title: "See how this works in practice",
      description: "Selected projects show different kinds of websites, from business presentations to service-focused and sales-oriented pages.",
    },
    pricing: {
      eyebrow: "Transparent pricing",
      title: "Packages and investment overview",
      description: "All prices are public and determined by actual project scope. Explore starting tiers or visit the full pricing page for comprehensive specifications.",
      label: "View full pricing",
      tiers: [
        {
          id: "packages",
          title: "Website development packages",
          price: `From ${landingStartingPrice}`,
          description: `US website packages: Landing Page (${landingStartingPrice}), Business Website (${businessStartingPrice}), Advanced Website (${advancedStartingPrice}), or E-commerce Website (${ecommerceStartingPrice}).`,
          anchor: "packages",
          actionLabel: "View packages",
        },
        {
          id: "custom-development",
          title: "Custom web applications",
          price: "Custom quote",
          description: "Purpose-built Next.js software solutions, client portals, custom dashboards, and business tools.",
          anchor: "custom-development",
          actionLabel: "Learn more",
        },
        {
          id: "additional-services",
          title: "Individual services",
          price: performanceStartingPrice,
          description: `Redesign (${redesignStartingPrice.toLowerCase()}), SEO audits (${seoStartingPrice.toLowerCase()}), speed optimization (${performanceStartingPrice.toLowerCase()}), and AI chatbots (${aiStartingPrice.toLowerCase()}).`,
          anchor: "additional-services",
          actionLabel: "View services",
        },
        {
          id: "maintenance",
          title: "Hosting and maintenance",
          price: basicCareStartingPrice,
          description: `Managed hosting (${hostingStartingPrice.toLowerCase()}), Basic Care (${basicCareStartingPrice.toLowerCase()}), and Business Care (${businessCareStartingPrice.toLowerCase()}) support plans.`,
          anchor: "maintenance",
          actionLabel: "Care plans",
        },
      ],
    },
    cta: {
      eyebrow: "Next step",
      title: "Have a project in mind?",
      description: "Briefly describe what you need, and I can suggest the best approach for your website.",
      label: "Request a quote",
    },
  },
  about: {
    metadata: {
      title: "About me - NMark Designs",
      description: "NMark Designs is the work of Nikola Marković: website design, development and maintenance for small businesses, services and projects that need a clear online presence.",
    },
    intro: {
      eyebrow: "NMark Designs / Nikola Marković",
      title: "A website that feels professional, built through a clear and grounded process",
      description: "NMark Designs is the name I use for website design, development and maintenance work for small businesses, service providers and projects that need a clean, fast and clear online presence.",
      imageAlt: "NMark Designs visual identity shown on a facade mockup.",
      imageCaption: "Visual direction: clean, modern and distinctive enough to be remembered.",
    },
    profile: {
      eyebrow: "Working Approach",
      title: "No big-agency theatre. The focus is a website that actually makes sense for your work",
      paragraphs: [
        "I am Nikola Marković, the frontend developer and designer behind NMark Designs, guiding projects from initial concept through to a stable, polished launch. I work with business owners, professionals, and organizations looking for a distinctive and dependable online presence.",
        "The advantage of working directly with a dedicated developer is absolute clarity: there are no middlemen, account managers, or bloated agency processes. Every architectural, design, and technical decision is made directly and transparently, focused on your actual business goals.",
        "In practice, that means thoughtful user experience, refined typography, and responsive layouts paired with high-performance code — whether the right foundation is a custom Next.js application, a tailor-made WordPress build, or a WooCommerce store. Every site is built with clean maintainability, semantic SEO fundamentals, and longevity in mind.",
        "NMark Designs is not built around generic templates or agency volume. It is an independent studio focused on custom digital solutions that look serious, load fast, and remain easy to maintain over time.",
      ],
      imageAlt: "Nikola Marković, founder of NMark Designs, standing in front of the NMARK — Making your digital mark sign.",
      caption: "NMark Designs as a visual signature for the work, not a large agency story.",
    },
    approach: {
      title: "How Collaboration Works",
      description: "A good website does not start with effects. It starts with understanding who it speaks to, what it needs to explain and which next step the visitor should take.",
      principles: [
        "Initial inquiry and requirements: I review your project goals, audience, and key needs.",
        "Scope and structure definition: we align on content, features, and the right technology.",
        "Transparent plan and proposal: a clear outline of deliverables with no hidden complexity.",
        "Design and frontend development: custom visual styling, clean code, and fast performance.",
        "Review, launch and support: cross-device testing, reliable launch, and agreed support.",
      ],
      contactTitle: "If you want a website that feels serious rather than template-made, we can talk.",
    },
  },
  contact: {
    metadata: {
      title: "Contact",
      description: "Discuss website development or maintenance with NMark Designs and request a quote. Get in touch by email, phone or WhatsApp.",
    },
    intro: {
      eyebrow: "Let's start a conversation",
      primaryAction: "Send an inquiry",
      title: "Contact me",
      description: "Have a question about my services, want to discuss working together or need help maintaining your website? I'm here to help.",
    },
    details: {
      title: "I'm here for you",
      description: "Have a question, an idea or a request for a quote? Give me a call or write to me.",
      email: "Email",
      phone: "Phone",
      whatsapp: "Message me on WhatsApp",
    },
    form: {
      title: "Interested in working together?",
      labels: { name: "Name", email: "Email", phone: "Phone", message: "Message" },
      optional: "optional",
      required: "Required fields are marked with an asterisk (*).",
      submit: "Send message",
      pending: "Processing message…",
      unavailableNotice: "Form delivery is not currently available. Please contact me directly by email, phone or WhatsApp.",
      reassurance: "I review every inquiry and get in touch with proposed next steps or a tailored project assessment.",
      validation: {
        required: "Complete this field.",
        tooLong: "This entry exceeds the allowed length. Please shorten it.",
        invalidValue: "Enter a valid text value.",
        invalidEmail: "Enter a valid email address.",
        invalidPhone: "Enter a valid phone number or leave this field empty.",
        spamDetected: "Submission could not be completed. Please try again.",
        rateLimited: "Too many requests. Please wait a few minutes before trying again.",
        turnstileFailed: "Security verification failed. Please refresh the page and try again.",
      },
      status: {
        invalid: "Check the marked fields. Your message has not been sent.",
        unavailable: "Your message has not been sent. Form delivery is not available yet. Please email me directly or give me a call.",
        error: "Your message could not be sent. Please try again or contact me directly.",
        success: "Your message has been accepted for sending.",
      },
    },
  },
  pricing: {
    metadata: {
      title: `Website development pricing — packages from ${landingStartingPrice} | NMark Designs`,
      description: `US website packages: landing pages from ${landingStartingPrice}, business websites from ${businessStartingPrice}, advanced sites from ${advancedStartingPrice} and online stores from ${ecommerceStartingPrice}. Compare scope and costs.`,
    },
    intro: {
      eyebrow: "Digital Services Pricing",
      title: "Website development pricing and services",
      description: "Review NMark Designs website packages for US clients, priced in USD. Your final quote depends on features, content and project scope. Additional services, hosting and maintenance also use US market prices in USD and are agreed separately.",
      primaryAction: "Request a Quote",
      secondaryAction: "Explore Packages",
    },
    websiteDevelopment: {
      resourcesLabel: "Pricing, scope and website planning",
      serviceAction: "Website development scope and examples",
      guideAction: "How to plan a website budget",
      eyebrow: "Website Development",
      title: "Website Development Packages",
      description: "Starting prices for complete web solutions. The final investment depends on specific requirements, content readiness, and technical scope.",
      startingFromLabel: "Starting from",
      ctaLabel: "Send an inquiry",
      includesLabel: "What's included in baseline scope:",
      scopeNotesLabel: "Scope note:",
      packages: {
        "landing-page": {
          name: "Landing Page",
          price: `From ${landingStartingPrice}`,
          description: "A professional single-page website for showcasing a specific service, product, marketing campaign, or focused offer.",
          features: [
            "One professionally designed page",
            "Responsive layout optimized for mobile devices",
            "Clear content hierarchy and conversion structure",
            "Contact form or clear conversion call-to-action",
            "Basic on-page SEO setup",
            "Basic technical optimization and accessibility",
            "Deployment setup on an agreed hosting platform",
          ],
          scopeNote: "Content copywriting, additional pages, and complex integrations are scoped separately.",
        },
        "business-website": {
          name: "Business Website",
          price: `From ${businessStartingPrice}`,
          description: "A professional multi-page website for small businesses, independent professionals, and local brands.",
          features: [
            "Up to 5 standard content pages",
            "Tailored responsive design without generic templates",
            "Integrated contact form for inquiries",
            "Core SEO metadata and structural hierarchy",
            "Basic technical speed and performance optimization",
            "Deployment setup and launch",
            "Content and assets provided by the client",
          ],
          scopeNote: "CMS, blog, multilingual support, and advanced integrations are not included in the starting price.",
        },
        "advanced-website": {
          name: "Advanced Website",
          price: `From ${advancedStartingPrice}`,
          description: "A more sophisticated website with custom components, content management (CMS), or additional interactive functionality.",
          features: [
            "Advanced visual and functional specifications",
            "Content management (WordPress or Next.js as agreed)",
            "Reusable components tailored to your brand",
            "Additional interactive elements and custom layout blocks",
            "Expanded SEO architecture and page hierarchy",
            "Higher-tier technical optimization and speed",
          ],
          scopeNote: "Final scope and technology selection are determined through a detailed project specification.",
        },
        ecommerce: {
          name: "E-commerce Website",
          price: `From ${ecommerceStartingPrice}`,
          description: "An online store for businesses that need a professional product catalog and reliable ordering workflow.",
          features: [
            "Store setup and configuration (WooCommerce)",
            "Professional responsive storefront optimized for shoppers",
            "Basic product catalog and category setup",
            "Tailored product and category page templates",
            "Cart and checkout flow configuration",
            "One agreed standard payment or ordering workflow",
            "Basic e-commerce SEO foundations",
            "Order testing and store launch",
          ],
          scopeNote: "Bulk product imports, ERP/POS integration, complex payment gateways, and third-party license fees are scoped separately.",
        },
      },
    },
    customDevelopment: {
      eyebrow: "Custom Software Engineering",
      title: "Custom Web Applications",
      price: "Custom quote",
      description: "When standard CMS platforms and templates cannot support your business operations. I build custom web applications from scratch, tailored to your workflows, users, and goals.",
      priceNotice: "The investment is determined exclusively by system architecture, user roles, and technical integrations.",
      capabilitiesTitle: "Technologies & capabilities:",
      capabilities: [
        "React & Next.js",
        "TypeScript",
        "Custom Dashboards",
        "Internal Business Tools",
        "Client Portals",
        "Booking & Reservation Systems",
        "API Integrations & Data Pipelines",
        "Authentication & Role-Based Access",
        "Workflow Automation",
        "Third-Party Service Integrations",
      ],
      cta: "Discuss Your Project",
    },
    additionalServices: {
      eyebrow: "Individual Services",
      title: "Optimization, Redesign & Focused Upgrades",
      description: "Focused services for existing websites that need a visual refresh, faster loading times, stronger visibility, or practical AI capabilities.",
      startingFromLabel: "Starting from",
      ctaLabel: "Send an inquiry",
      services: {
        redesign: {
          name: "Website Redesign",
          price: redesignStartingPrice,
          description: "Modernize the look of an existing website, improve mobile responsiveness, refine typography, and enhance user experience. Covers visual and structural redesign; complete platform migrations are scoped separately.",
        },
        seo: {
          name: "SEO Audit & Basic Optimization",
          price: seoStartingPrice,
          description: "Technical SEO review, metadata audit, heading structure, and Google indexability checks, paired with prioritized recommendations and basic agreed implementation. Does not promise search rankings or ongoing traffic growth.",
        },
        performance: {
          name: "Website Speed Optimization",
          price: performanceStartingPrice,
          description: "Performance audit, image compression and optimization, detection of slow-loading scripts, caching recommendations, and before/after measurements where feasible. No guaranteed benchmark scores.",
        },
        "ai-chatbot": {
          name: "AI Chatbot Integration",
          price: aiStartingPrice,
          description: "Integration of a tailored AI assistant trained on your business knowledge to answer FAQs and guide visitors toward contact. Recurring AI API usage and third-party hosting fees are separate.",
        },
      },
    },
    maintenance: {
      eyebrow: "Ongoing Support",
      title: "Hosting and Technical Website Maintenance",
      guideAction: "Calculate your annual website maintenance cost",
      description: "Hosting provides server resources and basic website availability. Maintenance covers updates, security checks, and backup verification where supported. Work and response scope depend on the selected plan and agreement.",
      notice: "Maintenance services are optional and separately agreed. Domain registration and third-party software licenses are separate.",
      ctaLabel: "Choose plan",
      plans: {
        hosting: {
          name: "Managed Hosting",
          target: "For eligible lightweight business websites",
          price: hostingStartingPrice,
          features: [
            "Optimized shared infrastructure for eligible lightweight websites",
            "Server setup and configuration",
            "Free SSL certificate (HTTPS)",
            "Technical availability and basic uptime monitoring",
          ],
          scopeNote: "Eligibility depends on resource usage, traffic, and technology. Domain registration and renewal are separate.",
        },
        "basic-care": {
          name: "Basic Care",
          target: "For stable business websites",
          price: basicCareStartingPrice,
          features: [
            "Routine CMS and plugin updates where applicable",
            "Regular website health and availability checks",
            "Basic security checks",
            "Backup verification where supported by the existing setup",
            "Resolution of minor technical issues within agreed scope",
          ],
          scopeNote: "Does not include staffed 24/7 support or unlimited support hours.",
        },
        "business-care": {
          name: "Business Care",
          target: "For active websites requiring priority response",
          price: businessCareStartingPrice,
          features: [
            "All activities from the Basic Care plan",
            "Minor content updates (text, images)",
            "Periodic speed and performance checks",
            "Priority handling relative to the basic plan",
            "Monthly overview of website technical health",
          ],
          scopeNote: "Major redesigns and new feature development are scoped as separate projects.",
        },
        "custom-support": {
          name: "Custom Support",
          target: "For WooCommerce, Next.js, and complex platforms",
          price: "Custom quote",
          features: [
            "Active WooCommerce stores with continuous orders",
            "Custom Next.js and TypeScript web applications",
            "Platforms with third-party API integrations",
            "AI chatbots and automated data workflows",
            "Agreed response times and tailored support scope",
          ],
          scopeNote: "Scope and engagement model defined according to system complexity and client requirements.",
        },
      },
    },
    process: {
      eyebrow: "Clear Process",
      title: "How the Collaboration Works",
      description: "Working directly with an independent developer means clear communication at every stage, without agency bureaucracy or hidden surprises.",
      steps: [
        {
          id: "inquiry",
          title: "Project Inquiry",
          description: "Send me the basic information about your business, website goals, and project budget via the contact form.",
        },
        {
          id: "scope",
          title: "Requirements & Scope",
          description: "Together we review the structure, page types, features, and the technical stack that best fits your goals.",
        },
        {
          id: "proposal",
          title: "Proposal & Agreement",
          description: "You receive a clear project proposal with defined deliverables, costs, and realistic timelines without hidden costs.",
        },
        {
          id: "deposit",
          title: "50% Initial Payment",
          description: "Once we agree on terms and the 50% initial payment is made, design and development begin.",
        },
        {
          id: "build",
          title: "Design & Implementation",
          description: "I design and code the website, optimize across devices, and test speed, usability, and features.",
        },
        {
          id: "handover",
          title: "Final Review & Handover",
          description: "After your final review and payment of the remaining 50%, the website goes live and you receive full access.",
        },
      ],
    },
    notes: {
      title: "Important Notes on Scope and Pricing",
      items: [
        "All listed prices are starting points for a defined baseline project scope. Final proposals reflect your specific requirements and features.",
        "Timelines begin after the client provides all necessary materials, copy, imagery, and confirmed structure.",
        "Domain registration and premium plugin licenses are not included in the development price and are scoped separately.",
        "Managed hosting and maintenance plans are optional recurring services agreed upon separately.",
        "Payment is split into two equal 50% installments: 50% advance before kickoff, and 50% upon final approval before handover.",
      ],
    },
    guideBanner: {
      eyebrow: "2026 Pricing Guide",
      title: "Looking for an in-depth breakdown of website costs in Serbia?",
      description: "Read my comprehensive guide analyzing pricing ranges for landing pages, business websites, online stores, and recurring domain/hosting costs.",
      label: "Read the 2026 guide",
    },
    faq: {
      eyebrow: "Help Center",
      title: "Frequently Asked Questions About Pricing",
      description: "Answers to common questions regarding starting prices, timelines, payment terms, ongoing maintenance, and technical options.",
      items: [
        {
          id: "fixed-prices",
          question: "Are the listed prices fixed?",
          paragraphs: [
            "Website packages show US starting prices in USD for a defined baseline scope. Additional services and care plans also use USD market prices. Every project is unique — if your requirements are simpler or more specific, I prepare an exact quote based on the agreed scope before work starts.",
          ],
        },
        {
          id: "whats-included",
          question: "What is included in the website price?",
          paragraphs: [
            "The baseline scope includes tailored visual design for your brand, responsive coding for all devices, basic on-page SEO setup, technical speed optimization, an inquiry contact form, and deployment to agreed hosting. Content and images are supplied by the client.",
          ],
        },
        {
          id: "timeline",
          question: "How long does it take to build a website?",
          paragraphs: [
            "Project duration depends on complexity and feedback turnaround. A landing page is typically completed in 7 to 14 days, a standard business website in 2 to 4 weeks, while complex builds and online stores take longer. Timelines start once all required content is provided.",
          ],
        },
        {
          id: "payment-terms",
          question: "How does payment work?",
          paragraphs: [
            "Payment is structured in two 50% milestones: a 50% deposit before design and development begin, and the remaining 50% upon completion after your review and approval, prior to handover. Maintenance services are billed periodically (monthly or annually) by agreement.",
          ],
        },
        {
          id: "domain-and-hosting",
          question: "Are domain and hosting included in the price?",
          paragraphs: [
            `Domain and hosting are not automatically included in the development price because requirements vary. I assist with selection and setup, and you can choose NMark Designs Managed Hosting (${hostingStartingPrice.toLowerCase()} for lightweight sites) or use an independent hosting provider.`,
          ],
        },
        {
          id: "self-update",
          question: "Can I update the website content myself?",
          paragraphs: [
            "Yes, whenever a CMS (content management system) such as WordPress or a custom admin interface is agreed upon as part of the project specification. For static sites, updates can be managed by the developer under a maintenance plan or as needed.",
          ],
        },
        {
          id: "redesign-service",
          question: "Can you redesign my existing website?",
          paragraphs: [
            `Yes. Website redesign starts ${redesignStartingPrice.toLowerCase()} and covers visual modernization, mobile responsiveness, typography, and UX improvements. If the project requires moving to an entirely new technology platform or migrating large databases, it is scoped as a new website build.`,
          ],
        },
        {
          id: "maintenance-options",
          question: "Do you offer ongoing website maintenance?",
          paragraphs: [
            `Yes. Basic Care (${basicCareStartingPrice.toLowerCase()}) includes updates where applicable, basic security checks, and backup verification where supported. Business Care (${businessCareStartingPrice.toLowerCase()}) adds minor content changes, performance checks, and priority request handling. Custom Support covers complex applications and WooCommerce stores. Work and response scope are agreed; plans do not include staffed 24/7 support.`,
          ],
        },
        {
          id: "ai-integration",
          question: "Can you integrate an AI assistant into my website?",
          paragraphs: [
            `Yes. I offer custom AI chatbot integration (${aiStartingPrice.toLowerCase()}) trained on your business knowledge to answer customer FAQs and route leads. Recurring model API usage and third-party hosting fees are billed separately.`,
          ],
        },
        {
          id: "custom-app-cost",
          question: "How much does a custom web application cost?",
          paragraphs: [
            "Custom web applications (client portals, dashboards, booking systems) do not have a fixed starting price because costs depend on user roles, database architecture, API integrations, and business logic. I provide a tailored quote after reviewing your specification.",
          ],
        },
        {
          id: "extra-features",
          question: "What happens if I request additional features during development?",
          paragraphs: [
            "Any adjustments or new features outside the agreed initial specification are communicated transparently. You will receive an estimate of the impact on timeline and cost before implementation begins, ensuring no surprise fees.",
          ],
        },
        {
          id: "international-clients",
          question: "Do you work with clients outside Serbia?",
          paragraphs: [
            "Yes. I regularly work with international clients. Communication happens smoothly online via email, WhatsApp, or video calls, and project delivery operates with full transparency.",
          ],
        },
      ],
    },
    cta: {
      eyebrow: "Next Step",
      title: "Have a project in mind",
      description: "Tell me a little about your project and I'll prepare a proposal based on your requirements.",
      label: "Request a Quote",
    },
  },
  caseStudy: {
    eyebrow: "Website project",
    client: "Client",
    location: "Location",
    category: "Industry",
    services: "Services",
    technologies: "Technologies and tools",
    challenge: "Challenge",
    approach: "My Approach",
    solution: "The Solution",
    technicalHighlights: "Technical Highlights",
    results: "Results & Deliverables",
    gallery: "Project views",
    relatedProjects: "Related Projects",
    navigation: "Project navigation",
    nextProject: "Next project",
    contactTitle: "Looking for a similar solution for your business?",
    contactDescription: "Whether you need an e-commerce store, a custom Next.js web application, or a complete redesign, I can evaluate your goals and suggest a clear roadmap.",
    contactAction: "Request a Free Quote",
  },
  home: {
    metadata: {
      title: "Web Design and Website Development",
      description: "NMark Designs creates modern, fast, responsive websites for small businesses, freelancers, and brands, with web design, development, SEO, and maintenance support.",
    },
    hero: {
      eyebrow: "WEB DESIGN · WEB DEVELOPMENT · SEO",
      title: "Modern Websites, Thoughtfully Built",
      subtitle: "A website that looks great. And works even better.",
      description: "From the first idea to the final detail, I design and develop websites that look great, load fast, and serve a clear business purpose.",
      primaryAction: "Request a Free Quote",
      secondaryAction: "View Portfolio",
      imageAlt: "NMark Designs website project montage on a phone, tablet, and printed mockups.",
    },
    projects: {
      eyebrow: "Selected work",
      title: "Projects that shape my approach to design and development",
      description: "Real websites for different industries, selected for the way they bring structure, visual identity, and technical foundations together.",
    },
    services: {
      eyebrow: "Your online presence deserves more",
      title: "Modern websites\nA thoughtful approach",
      description: "From visual branding and UI design to custom Next.js and WordPress engineering, SEO fundamentals, and ongoing support.",
      imageAlt: "The Mađioničar Bojan website displayed on a laptop beside a coffee cup on a desk.",
      detailsAction: "Explore all services",
      items: [
        {
          id: "design",
          title: "Modern web design",
          description: "Every detail is designed to reflect what your brand stands for and capture the attention of your audience.",
        },
        {
          id: "seo",
          title: "Search engine optimization",
          description: "My approach to SEO helps improve your brand's visibility in search results and connect you with the right audience.",
        },
        {
          id: "responsive",
          title: "Made for every device",
          description: "My designs adapt to phones, tablets, and computers. I want every visitor to have a great experience on your website, whatever their screen size.",
        },
      ],
      maintenance: {
        id: "maintenance",
        title: "Maintenance and updates",
        description: "The web keeps changing, and I keep up with it for you. I regularly update your website, with technical support and security checks.",
      },
    },
    cta: {
      eyebrow: "Don't let your business go unseen",
      title: "A website that works for you",
      description: "Get in touch for a free consultation and find out how I can help improve your online presence.",
    },
    faq: {
      eyebrow: "Help center",
      title: "Frequently asked questions",
      description: "Clear answers to essential questions about pricing, technology, workflows, and website support.",
      items: [
        {
          id: "pricing",
          question: "How much does website development cost?",
          paragraphs: [`Pricing depends on the project scope and functional requirements. US starting prices are ${landingStartingPrice} for landing pages, ${businessStartingPrice} for business websites, ${advancedStartingPrice} for advanced websites, and ${ecommerceStartingPrice} for online stores. Custom web applications and specialized requirements are quoted based on technical specifications.`],
        },
        {
          id: "services",
          question: "What services does NMark Designs studio provide?",
          paragraphs: ["NMark Designs provides full-cycle web solutions: custom business and marketing websites, WordPress and WooCommerce e-commerce stores, custom Next.js frontend development, migrations from platforms like Squarespace, branding and visual design, technical SEO foundations, multilingual architecture, and ongoing technical support."],
        },
        {
          id: "wordpress-vs-custom",
          question: "What is the difference between WordPress and custom development?",
          paragraphs: ["The choice depends on project requirements, workflow, and budget. WordPress is a practical option when you need an accessible CMS to edit articles, copy, and product catalogs independently. I develop custom Next.js solutions when projects demand a tailored frontend, specific interactive flows, focused resource optimization, or an architecture free from reliance on third-party plugins."],
        },
        {
          id: "timeline",
          question: "How long does it take to build a website?",
          paragraphs: ["Standard timelines are 7 to 14 days for landing pages, 2 to 4 weeks for standard business websites, while more complex builds and online stores take longer depending on scope. Timelines begin once the client supplies all necessary content, copy, and visual assets."],
        },
        {
          id: "seo",
          question: "Is search engine optimization included in the build?",
          paragraphs: ["Yes, every website includes technical SEO foundations required for search engine crawling and indexing: semantic HTML hierarchy, localized metadata, canonical tags, XML sitemap generation, and Core Web Vitals performance optimization."],
        },
        {
          id: "redesign",
          question: "When is a website redesign worthwhile?",
          paragraphs: ["A redesign is worthwhile when your existing website fails to generate enquiries, performs sluggishly on mobile devices, looks outdated, or no longer reflects your current service offerings. My goal is clearer messaging, faster speed, and a direct conversion path."],
        },
        {
          id: "process",
          question: "How does the collaboration process work?",
          paragraphs: ["Our collaboration follows five defined phases: 1. Initial inquiry and requirements review, 2. Scope definition and structural planning, 3. Solution proposal and agreed plan, 4. Custom design and frontend development, 5. Cross-device testing, launch, and agreed technical support."],
        },
        {
          id: "payment",
          question: "How does payment work?",
          paragraphs: [],
          list: [
            "A 50% advance deposit is paid before project work commences.",
            "The remaining 50% is settled upon completion, prior to final launch and access handover.",
            "Website maintenance retainers are invoiced monthly, quarterly, or annually by agreement.",
          ],
        },
        {
          id: "hosting",
          question: "Are domain and hosting costs included?",
          paragraphs: ["No, domain registration and hosting services are billed directly by the chosen providers. NMark Designs assists with provider selection, setup, and DNS configuration."],
        },
        {
          id: "maintenance",
          question: "What does website maintenance include?",
          paragraphs: ["Basic Care covers updates where applicable, basic security checks, and backup verification where supported. Business Care adds minor content changes, performance checks, and priority request handling. Work and response scope are agreed; plans do not include staffed 24/7 support."],
        },
      ],
    },
  },
} satisfies Dictionary;

export default en;
