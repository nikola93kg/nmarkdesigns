import type { Locale, Localized } from "@/lib/i18n";
import { blogEditorial } from "@/content/blog-editorial";

export interface BlogSection {
  heading: string;
  paragraphs: readonly string[];
  list?: readonly string[];
  blocks?: readonly BlogBlock[];
  media?: readonly BlogMedia[];
}

export type BlogBlock =
  | { type: "maintenanceCalculator" }
  | {
      type: "table";
      caption?: string;
      columns: readonly string[];
      rows: readonly (readonly string[])[];
    }
  | {
      type: "subsections";
      items: readonly {
        heading: string;
        paragraphs: readonly string[];
        list?: readonly string[];
      }[];
    }
  | {
      type: "cards";
      items: readonly {
        title: string;
        eyebrow?: string;
        body: string;
        list?: readonly string[];
      }[];
    }
  | {
      type: "metrics";
      items: readonly {
        label: string;
        title: string;
        value: string;
        body: string;
      }[];
    }
  | {
      type: "verdict";
      title: string;
      statement: string;
      note: string;
    }
  | {
      type: "flow";
      items: readonly {
        label: string;
        title: string;
      }[];
    }
  | {
      type: "comparison";
      items: readonly {
        title: string;
        body: string;
        list: readonly string[];
      }[];
    }
  | {
      type: "checklist";
      items: readonly string[];
    }
  | {
      type: "faq";
      items: readonly {
        question: string;
        answer: string;
      }[];
    }
  | {
      type: "linkList";
      title: string;
      items: readonly {
        label: string;
        href: string;
      }[];
    }
  | {
      type: "cta";
      title: string;
      body: string;
      label: string;
      href: string;
    };

export interface BlogMedia {
  image: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  publishedOn: string;
  updatedOn?: string;
  title: Localized<string>;
  seoTitle?: Localized<string>;
  description: Localized<string>;
  excerpt: Localized<string>;
}

export interface LocalizedBlogPost {
  image: string;
  heroBackground: {
    image: string;
    width: number;
    height: number;
    position?: string;
  };
  socialImage: string;
  imageType?: string;
  width: number;
  height: number;
  caption: string;
  topic: string;
  answer: string;
  sources: readonly { label: string; href: string }[];
  cta?: {
    title: string;
    description: string;
    label: string;
    secondaryLabel?: string;
    secondaryHref?: string;
  };
  id: string;
  slug: string;
  publishedOn: string;
  updatedOn: string;
  readTimeMinutes: number;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  coverAlt: string;
  sections: readonly BlogSection[];
}

export const maintenanceGuideSlug = "koliko-kosta-odrzavanje-sajta";

export const blogPosts: readonly BlogPost[] = [
  {
    id: "website-maintenance-cost",
    slug: maintenanceGuideSlug,
    publishedOn: "2026-12-22",
    title: {
      sr: "Koliko košta održavanje sajta? Izračunajte trošak za 12 meseci",
      en: "How Much Does Website Maintenance Cost? Plan Your Next 12 Months",
    },
    seoTitle: {
      sr: "Održavanje sajta – cena i godišnji kalkulator",
      en: "Website Maintenance Cost Calculator & Guide",
    },
    description: {
      sr: "Koliko mesečno košta održavanje sajta u Srbiji? Uporedite planove i izračunajte godišnji trošak održavanja, hostinga, domena i licenci.",
      en: "Compare monthly website maintenance plans for US small businesses. Use the calculator to budget for a year of support, hosting, domain renewals and licenses.",
    },
    excerpt: {
      sr: "Već plaćate hosting. Šta onda dobijate za mesečno održavanje? Pogledajte dva primera i unesite svoje iznose u kalkulator za narednih 12 meseci.",
      en: "You already pay for hosting. What does a monthly maintenance fee cover? Compare two examples, then use your own renewal prices to work out a year of costs.",
    },
  },
  {
    id: "instagram-tiktok-vs-sajt-2027",
    slug: "sajt-vs-instagram-tiktok-ai-pretraga-2027",
    publishedOn: "2026-12-08",
    title: {
      sr: "„Šta će mi sajt, imam Instagram i TikTok?“ — zašto vas AI i ozbiljni kupci u 2027. uopšte ne vide",
      en: "“I Already Have Instagram & TikTok, Why Do I Need a Website?” — The 2027 AI Search Reality",
    },
    seoTitle: {
      sr: "Sajt ili Instagram i TikTok u 2027: SEO, AI pretraga i upiti",
      en: "Website vs. Instagram & TikTok in 2027: AI Search & Leads",
    },
    description: {
      sr: "Dobijate upite preko Instagrama i TikToka i pitate se šta će vam sajt? Saznajte zašto profili gube AI preporuke, ozbiljne kupce i kontrolu u 2027.",
      en: "Getting leads on Instagram and TikTok and wondering why you need a website? Learn why social-only businesses miss AI recommendations, high-intent buyers, and control in 2027.",
    },
    excerpt: {
      sr: "Google može da indeksira javne Instagram Reels objave, ali profil bez sajta i dalje ostaje bez jasne ponude, cena i preporuka u AI pretrazi. Evo šta donosi sopstveni sajt u 2027.",
      en: "Google can index public Instagram Reels, yet a social profile alone lacks structured pricing, service pages, and AI search authority. Here is why an owned website wins serious buyers in 2027.",
    },
  },
  {
    id: "vibe-coding-produkcija-2026",
    slug: "vibe-coding-lovable-bolt-sajt-produkcija-2026",
    publishedOn: "2026-12-01",
    title: {
      sr: "Vibe coding (Lovable, Bolt, v0): zašto AI sajt „za vikend“ često puca u produkciji",
      en: "Vibe Coding (Lovable, Bolt, v0): Why a Weekend AI Website Fails in Production",
    },
    seoTitle: {
      sr: "Vibe coding (Lovable, Bolt, v0): SEO, bezbednost i produkcija",
      en: "Vibe Coding (Lovable, Bolt, v0): SEO, Security & Production",
    },
    description: {
      sr: "Napravili ste sajt ili MVP u Lovable-u, Bolt-u ili v0? Saznajte gde vibe coding puca u produkciji — bezbednost, RLS, JavaScript SEO, troškovi i kada vredi dorada.",
      en: "Built a site or MVP with Lovable, Bolt.new or v0? See where vibe coding breaks in production — security, RLS, JavaScript SEO, costs, and when to harden or rebuild.",
    },
    excerpt: {
      sr: "Vibe coding ubrzava put do prvog prototipa, ali „radi u preview-u“ nije isto što i bezbedan, brz i vidljiv sajt za prave klijente. Evo šta treba proveriti pre objave.",
      en: "Vibe coding gets you to a clickable prototype fast, but working in preview is not the same as a secure, crawlable site for real customers. Here is what to verify before launch.",
    },
  },
  {
    id: "ai-business-check-2026",
    slug: "da-li-ai-moze-da-pronadje-vas-biznis",
    publishedOn: "2026-11-17",
    title: {
      sr: "Da li AI može da pronađe i preporuči vaš biznis?",
      en: "Can AI Find and Recommend Your Business?",
    },
    seoTitle: {
      sr: "Da li AI preporučuje vaš biznis? Proverite ChatGPT i Google",
      en: "Can AI Find Your Business? Check ChatGPT and Google Visibility",
    },
    description: {
      sr: "Praktična provera AI vidljivosti: pitanja za ChatGPT i Google, provera izvora, novi izveštaji i plan popravki koji povezuje vaš sajt sa stvarnim upitima.",
      en: "Check your business visibility in AI: questions for ChatGPT and Google, source checks, current reporting tools and a repair plan focused on real enquiries.",
    },
    excerpt: {
      sr: "AI zna naziv vaše firme — ali da li vas pronalazi klijent koji taj naziv ne zna? Evo kako da proverite odgovore, izvore i sledeće korake.",
      en: "AI recognizes your business name. Can a customer who does not know that name discover you? Check the answers, sources and practical next steps.",
    },
  },
  {
    id: "redesign-signs-2026",
    slug: "10-znakova-da-je-vreme-za-redizajn-sajta-2026",
    publishedOn: "2026-11-10",
    title: {
      sr: "10 znakova da je vreme za redizajn vašeg sajta u 2026",
      en: "10 Signs It's Time to Redesign Your Website in 2026",
    },
    seoTitle: {
      sr: "10 znakova za redizajn sajta u 2026: Zašto gubite upite i SEO?",
      en: "10 Signs You Need a Website Redesign in 2026: Stop Losing Leads",
    },
    description: {
      sr: "Kako znati kada je vreme za redizajn sajta? Otkrijte 10 ključnih znakova: od pada upita i sporog mobilnog prikaza, do nevidljivosti za AI pretraživače i spore infrastrukture.",
      en: "How do you know when it's time to redesign your website? Discover 10 critical signs: from falling conversion rates and poor mobile UX to AI search invisibility and slow hosting.",
    },
    excerpt: {
      sr: "Kozmetičko osveženje boja ne rešava problem ako je arhitektura zastarela. Saznajte kada je redizajn investicija koja vraća upite, a kada nepotreban trošak.",
      en: "A fresh coat of paint won't fix broken page structure. Discover when a website redesign turns lost traffic into enquiries, and how to plan it right in 2026.",
    },
  },
  {
    id: "seo-aeo-geo-2026",
    slug: "seo-aeo-geo-razlike-2026",
    publishedOn: "2026-11-03",
    title: {
      sr: "SEO, AEO i GEO — šta je razlika i šta je potrebno vašem sajtu u 2026?",
      en: "SEO, AEO and GEO: What’s the Difference and What Does Your Website Need in 2026?",
    },
    seoTitle: {
      sr: "SEO, AEO i GEO: razlike i prioriteti za sajt u 2026.",
      en: "SEO, AEO and GEO: Differences and Website Priorities in 2026",
    },
    description: {
      sr: "Šta znače SEO, AEO i GEO? Saznajte kako se razlikuju rangiranje, direktni odgovori i AI citati, i u šta prvo ulagati na poslovnom sajtu u 2026.",
      en: "What do SEO, AEO and GEO mean? Compare rankings, direct answers and AI citations, and learn what to prioritize on your business website in 2026.",
    },
    excerpt: {
      sr: "Tri skraćenice ne znače da su vam potrebna tri odvojena sajta ili budžeta. Razlika je u tome gde korisnik dobija odgovor i kako procenjujete uspeh.",
      en: "Three acronyms do not require three separate websites or budgets. The difference is where people get their answers and how you measure success.",
    },
  },
  {
    id: "wordpress-vs-nextjs-poslovni-sajt",
    slug: "wordpress-vs-nextjs-poslovni-sajt",
    publishedOn: "2026-10-27",
    updatedOn: "2026-11-18",
    title: {
      sr: "WordPress ili Next.js u 2026: šta je bolji izbor za poslovni web sajt?",
      en: "WordPress or Next.js in 2026: Which Is Better for a Business Website?",
    },
    seoTitle: {
      sr: "WordPress ili Next.js u 2026: cena, SEO i održavanje",
      en: "WordPress vs Next.js in 2026: Cost, SEO and Maintenance",
    },
    description: {
      sr: "WordPress ili Next.js za poslovni sajt? Uporedite izradu, hosting, održavanje, brzinu i SEO, uz primere iz portfolija i računicu troškova za tri godine.",
      en: "WordPress or Next.js for your business website? Compare development, hosting, maintenance, speed and SEO, with portfolio examples and three-year cost scenarios.",
    },
    excerpt: {
      sr: "WordPress donosi gotov sistem za uređivanje sadržaja. Next.js daje slobodu za namenski razvoj. Pravi izbor zavisi od posla koji sajt treba da obavlja i troškova posle objave.",
      en: "WordPress includes a content management system. Next.js offers flexibility for custom development. The right choice depends on your website’s job and its costs after launch.",
    },
  },
  {
    id: "ai-chatbot-za-sajt-2026",
    slug: "ai-chatbot-za-sajt-cena-isplativost-2026",
    publishedOn: "2026-10-20",
    title: {
      sr: "AI chatbot za sajt: koliko košta, šta može da radi i da li se isplati u 2026?",
      en: "AI Chatbot for Your Website: Cost, Capabilities, and Value in 2026",
    },
    seoTitle: {
      sr: "AI chatbot za sajt: cena i isplativost u 2026.",
      en: "Website AI Chatbot: Pricing and Value in 2026",
    },
    description: {
      sr: "Kolika je cena AI chatbota za sajt u 2026? Uporedite FAQ bot i AI asistenta, troškove integracije i korišćenja, pretragu kataloga i prikupljanje upita.",
      en: "What does a website AI chatbot cost in 2026? Compare FAQ bots and AI assistants, setup and running costs, catalog search, and lead collection.",
    },
    excerpt: {
      sr: "Jedan chatbot samo prikazuje unapred napisane odgovore. Drugi pretražuje katalog i priprema upit za prodaju. Razlika određuje i cenu i poslovnu vrednost.",
      en: "One chatbot displays scripted answers. Another searches your catalog and prepares a sales enquiry. That difference shapes both its cost and its business value.",
    },
  },
  {
    id: "google-ai-sadrzaj-2026-chatgpt-seo",
    slug: "google-ai-sadrzaj-2026-chatgpt-seo",
    publishedOn: "2026-10-13",
    updatedOn: "2026-10-13",
    title: {
      sr: "Da li sajt napravljen uz pomoć AI alata može da se rangira na Google-u?",
      en: "Can an AI-Built Website Rank on Google?",
    },
    seoTitle: {
      sr: "AI sajt i Google SEO u 2026: Može li da se rangira?",
      en: "Can AI-Built Websites Rank on Google? SEO in 2026",
    },
    description: {
      sr: "Google ne kažnjava AI sadržaj samo zato što je nastao uz AI alat. Saznajte šta se promenilo 1. oktobra 2026. i koje ljudske i tehničke provere su potrebne.",
      en: "Google does not penalize content simply because an AI tool helped create it. Learn what changed on October 1, 2026, and which human and technical checks still matter.",
    },
    excerpt: {
      sr: "AI može da napiše tekst, generiše kod ili sastavi sajt, ali rangiranje zavisi od tačnosti, originalne vrednosti, tehničke dostupnosti i ljudske provere.",
      en: "AI can draft copy, generate code, or assemble a website, but rankings still depend on accuracy, original value, technical accessibility, and human review.",
    },
  },
  {
    id: "ai-search-google-overviews-chatgpt",
    slug: "ai-menja-google-pretragu-ai-overviews-chatgpt-ai-search",
    publishedOn: "2026-10-06",
    updatedOn: "2026-11-17",
    title: {
      sr: "AI menja Google pretragu: kako pripremiti sajt za AI Overviews, ChatGPT i AI Search",
      en: "AI is transforming Google Search: how to prepare your website for AI Overviews, ChatGPT, and AI Search",
    },
    seoTitle: {
      sr: "AI menja Google pretragu: kako pripremiti sajt za AI Search | NMark Designs",
      en: "AI is changing Google Search: how to prepare your site for AI Search | NMark Designs",
    },
    description: {
      sr: "Google AI Overviews i ChatGPT menjaju način na koji ljudi pronalaze firme. Saznajte kako pripremiti sajt za SEO, AI Search i budućnost pretrage.",
      en: "Google AI Overviews and ChatGPT are changing how people find businesses. Learn how to prepare your website for SEO, AI Search, and the future of search.",
    },
    excerpt: {
      sr: "Korisnik više ne mora uvek da klikne na prvi rezultat na Google-u. AI može da pročita desetine izvora i sastavi odgovor umesto njega. To ne znači da je SEO mrtav — znači da vaš sajt sada mora da bude i dobar rezultat i dobar izvor.",
      en: "Users no longer always have to click the first Google result. AI can read dozens of sources and synthesize an answer. That does not mean SEO is dead — it means your site must be both a great result and a reliable source.",
    },
  },
  {
    id: "gta-vi-website-web-dizajn-core-web-vitals",
    slug: "gta-vi-website-web-dizajn-core-web-vitals",
    publishedOn: "2026-09-29",
    updatedOn: "2026-09-29",
    title: {
      sr: "GTA VI ima jedan od najzanimljivijih sajtova 2026. — šta web dizajneri mogu da nauče od Rockstara?",
      en: "GTA VI has one of the most interesting websites of 2026 — what can web designers learn from Rockstar?",
    },
    seoTitle: {
      sr: "GTA VI Website: Web Dizajn, UX i Core Web Vitals Analiza",
      en: "GTA VI Website: Web Design, UX and Core Web Vitals Analysis",
    },
    description: {
      sr: "Analiziramo GTA VI website: storytelling, UX, hero sekciju, performanse i Core Web Vitals — i šta običan biznis može da nauči od Rockstara.",
      en: "We analyse the GTA VI website: storytelling, UX, the hero section, performance and Core Web Vitals — and what an ordinary business can learn from Rockstar.",
    },
    excerpt: {
      sr: "Rockstar pokazuje koliko daleko mogu da idu brend, vizuelno pripovedanje i atmosfera. Ali zašto isti pristup nije automatski dobar izbor za lokalni biznis?",
      en: "Rockstar shows how far branding, visual storytelling and atmosphere can go. But why is the same approach not automatically right for a local business?",
    },
  },
  {
    id: "website-pricing-serbia-2026",
    slug: "koliko-kosta-izrada-web-sajta-u-srbiji-2026",
    publishedOn: "2026-09-22",
    updatedOn: "2026-11-18",
    title: {
      sr: "Koliko košta izrada web sajta u Srbiji 2026?",
      en: "How much does website development cost in Serbia in 2026?",
    },
    seoTitle: {
      sr: "Koliko košta izrada sajta u Srbiji? Cene i troškovi 2026",
      en: "Website development cost in Serbia 2026: prices and guide",
    },
    description: {
      sr: "Koliko košta izrada web sajta u Srbiji 2026? Detaljan vodič kroz cene i troškove: poslovni sajtovi, WordPress, internet prodavnice i NMark Designs paketi.",
      en: "See how much website development costs in Serbia in 2026, with ranges for business sites, WordPress builds, online stores, and custom development.",
    },
    excerpt: {
      sr: "Jasan vodič kroz cene landing stranica, poslovnih sajtova, web shopova i custom aplikacija, uz pitanja koja treba postaviti pre ponude.",
      en: "A practical guide to landing page, business website, web shop, and custom application pricing, with questions to ask before accepting a quote.",
    },
  },
  {
    id: "iphone-duo-responsive-design",
    slug: "iphone-duo-responsive-web-dizajn",
    publishedOn: "2026-09-15",
    title: {
      sr: "iPhone Duo menja responsive web dizajn — da li je vaš sajt spreman za foldable telefone?",
      en: "iPhone Duo changes responsive web design — is your website ready for foldable phones?",
    },
    seoTitle: {
      sr: "iPhone Duo i budućnost responsive web dizajna",
      en: "iPhone Duo and the future of responsive web design",
    },
    description: {
      sr: "Appleov foldable iPhone Duo pokazuje zašto mobilna verzija sajta više ne može da se proverava samo na jednom telefonu i par breakpointova.",
      en: "Apple's foldable iPhone Duo shows why a mobile website can no longer be checked on one phone and a few breakpoints.",
    },
    excerpt: {
      sr: "Foldable telefoni pomeraju granicu između telefona i tableta. Zato responsive web dizajn mora da bude fluidan, testiran i spreman za više stanja ekrana.",
      en: "Foldable phones blur the line between phone and tablet. Responsive web design now needs to be fluid, tested, and ready for more screen states.",
    },
  },
  {
    id: "local-business-homepage-check",
    slug: "homepage-checklist-za-lokalni-biznis",
    publishedOn: "2026-09-15",
    title: {
      sr: "5 stvari koje lokalni biznis treba da popravi na početnoj stranici",
      en: "5 homepage fixes local businesses should make first",
    },
    description: {
      sr: "Kratka kontrolna lista za početnu stranicu: jasna ponuda, kontakt, mobilni prikaz, društveni dokaz i jasan sledeći korak.",
      en: "A practical homepage checklist: clear offer, contact paths, mobile experience, trust signals, and one clear next step.",
    },
    excerpt: {
      sr: "Ako sajt izgleda lepo, ali ne donosi upite, problem je često u osnovnoj strukturi početne stranice.",
      en: "If a site looks good but doesn’t generate enquiries, the issue is often the homepage structure.",
    },
  },
  {
    id: "website-audit-framework",
    slug: "kako-da-radite-brzi-audit-sajta",
    publishedOn: "2026-09-15",
    title: {
      sr: "Kako da uradite besplatni 10-minutni audit sajta koji stvarno pomaže",
      en: "How to run a 10-minute website audit that is actually useful",
    },
    description: {
      sr: "Jednostavan okvir za audit koji donosi vrednost: mobilna upotrebljivost, poverenje i put do upita.",
      en: "A simple audit framework focused on mobile usability, trust, and enquiry paths.",
    },
    excerpt: {
      sr: "Audit je najbolji kada je kratak, specifičan i usmeren na sledeći korak, bez tehničkog prenatrpavanja.",
      en: "Audits work best when they are short, specific, and oriented around the next practical step.",
    },
  },
  {
    id: "portfolio-storytelling",
    slug: "kako-da-portfolio-donosi-kvalitetne-upite",
    publishedOn: "2026-09-15",
    title: {
      sr: "Kako da portfolio ne bude galerija, već izvor kvalitetnih upita",
      en: "How to make portfolio pages generate better enquiries",
    },
    description: {
      sr: "Umesto samih screenshotova, predstavite problem klijenta, odluku i poslovnu korist koju novi sajt donosi.",
      en: "Don’t post only screenshots—show the business problem, your decision, and practical value.",
    },
    excerpt: {
      sr: "Dobri portfolio primeri ne pokazuju samo kako sajt izgleda, već zašto je napravljen na taj način.",
      en: "Strong portfolio posts explain not only how a site looks, but why key decisions were made.",
    },
  },
];

export function getBlogPosts(locale: Locale): readonly LocalizedBlogPost[] {
  return blogPosts.map((post) => ({
    id: post.id,
    slug: post.slug,
    publishedOn: post.publishedOn,
    updatedOn: post.updatedOn ?? post.publishedOn,
    readTimeMinutes: Math.max(1, Math.ceil([blogEditorial[post.id].answer[locale], ...blogEditorial[post.id].sections[locale].flatMap((section) => [section.heading, ...section.paragraphs, ...(section.list ?? []), ...(section.blocks ?? []).flatMap((block) => blockText(block))])].join(" ").split(/\s+/).length / 200)),
    title: post.title[locale],
    seoTitle: (post.seoTitle ?? post.title)[locale],
    description: post.description[locale],
    excerpt: post.excerpt[locale],
    coverAlt: blogEditorial[post.id].alt[locale],
    sections: blogEditorial[post.id].sections[locale],
    image: blogEditorial[post.id].image,
    heroBackground: blogEditorial[post.id].heroBackground,
    socialImage: blogEditorial[post.id].image,
    imageType: blogEditorial[post.id].imageType,
    width: blogEditorial[post.id].width,
    height: blogEditorial[post.id].height,
    caption: blogEditorial[post.id].caption[locale],
    topic: blogEditorial[post.id].topic[locale],
    answer: blogEditorial[post.id].answer[locale],
    sources: blogEditorial[post.id].sources,
    cta: blogEditorial[post.id].cta?.[locale],
  }));
}

export function getBlogPost(locale: Locale, slug: string): LocalizedBlogPost | null {
  return getBlogPosts(locale).find((post) => post.slug === slug) ?? null;
}

function blockText(block: BlogBlock): readonly string[] {
  switch (block.type) {
    case "maintenanceCalculator":
      return [];
    case "table":
      return [block.caption ?? "", ...block.columns, ...block.rows.flat()];
    case "subsections":
      return block.items.flatMap((item) => [item.heading, ...item.paragraphs, ...(item.list ?? [])]);
    case "cards":
      return block.items.flatMap((item) => [item.eyebrow ?? "", item.title, item.body, ...(item.list ?? [])]);
    case "metrics":
      return block.items.flatMap((item) => [item.label, item.title, item.value, item.body]);
    case "verdict":
      return [block.title, block.statement, block.note];
    case "flow":
      return block.items.flatMap((item) => [item.label, item.title]);
    case "comparison":
      return block.items.flatMap((item) => [item.title, item.body, ...item.list]);
    case "checklist":
      return block.items;
    case "faq":
      return block.items.flatMap((item) => [item.question, item.answer]);
    case "linkList":
      return [block.title, ...block.items.map((item) => item.label)];
    case "cta":
      return [block.title, block.body, block.label];
  }
}
