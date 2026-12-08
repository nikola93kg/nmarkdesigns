import type { BlogSection } from "@/content/blog";
import type { Editorial } from "@/content/blog-editorial";
import {
  formatAdditionalStartingPrice,
  formatCarePlanStartingPrice,
  formatWebsiteStartingPrice,
} from "@/content/pricing";

const sectionsSr: readonly BlogSection[] = [
  {
    heading: "Da li Google i AI uopšte „vide“ Instagram i TikTok u 2027?",
    paragraphs: [
      "„Šta će mi sajt kad sve kupce dobijam preko Instagrama i TikToka?“ Ovo je i dalje najčešća rečenica koju čujemo od vlasnika malih firmi, salona, majstora, konsultanata i lokalnih brendova — i donedavno je delovala potpuno logično ako su DM poruke stizale redovno.",
      "Istina u 2026. i na pragu 2027. jeste nijansiranija: javne fotografije i Reels objave sa profesionalnih Instagram profila (Business i Creator nalozi punoletnih vlasnika koji nisu isključili tu opciju) mogu da se pojave u Google i Bing rezultatima pretrage. TikTok video zapisi takođe se indeksiraju za određene upite.",
      "Ali indeksiran video nije isto što i jasan izvor za AI odgovor ili ozbiljnog kupca. Google dokumentacija za AI funkcije i AI Overviews naglašava da sistemi za odgovore biraju izvore koji jasno, tekstualno i proverljivo odgovaraju na konkretno pitanje. Instagram Story objave, Highlights, direktni odgovori u DM-u i privatni ili lični nalozi ostaju van pretrage — a opis ispod Reels-a retko sadrži cenovnik, uslove rada, lokaciju i tehničke detalje koji grade poverenje.",
    ],
    blocks: [
      {
        type: "cards",
        items: [
          {
            eyebrow: "Šta mreže rade odlično",
            title: "Pažnja, emocija i brzi domet",
            body: "Instagram i TikTok donose prvi kontakt sa ljudima koji vas još nisu tražili — kroz kratak video, atmosferu rada, recenzije u komentarima i svakodnevno prisustvo.",
          },
          {
            eyebrow: "Gde društvene mreže staju",
            title: "Struktura, pretraga i „cena u DM“",
            body: "Kada kupac pita Google, ChatGPT ili Perplexity „koga preporučuješ za X u mom gradu i koliko košta“, profil bez jasnih stranica usluga i cena lako ispada iz najužeg izbora.",
          },
          {
            eyebrow: "Šta dodaje sopstveni sajt",
            title: "Kontrola, AI čitljivost i konverzija",
            body: "Sajt daje stalne URL-ove, jasne pakete, dokaze radova, kontakt formu, merenje upita i punu kontrolu nad prezentacijom — bez zavisnosti od algoritma ili zaključanog naloga.",
          },
        ],
      },
    ],
  },
  {
    heading: "Instagram / TikTok profil vs. poslovni sajt u 2027.",
    paragraphs: [
      "Najlakši način da vidite gde gubite kupce jeste direktno poređenje onoga što društvene mreže nude i onoga što očekuju savremeni pretraživači, AI alati i kupci spremni da plate.",
    ],
    blocks: [
      {
        type: "table",
        caption: "Poređenje nastupa samo na društvenim mrežama i sopstvenog poslovnog sajta",
        columns: ["Kriterijum", "Samo Instagram / TikTok", "Poslovni sajt (+ mreže kao podrška)"],
        rows: [
          [
            "Google SEO i AI preporuke (GEO/AEO)",
            "Ograničeno na javne objave i kratke opise; bez stranica usluga, FAQ-a i strukturiranih podataka",
            "Namenske stranice za svaku uslugu, jasan tekstualni odgovor, FAQ i Schema.org podaci",
          ],
          [
            "Cene i jasnoća ponude",
            "Često skriveno u Highlights-ima ili „cena u DM“, što odbija kupce koji porede ponude",
            "Jasan pregled paketa, obima rada i sledećeg koraka u svako doba dana",
          ],
          [
            "Vlasništvo i rizik naloga",
            "Iznajmljena platforma: pad organskog dometa, blokada oglasa ili hakovan profil brišu kanal",
            "Sopstveni domen, sadržaj i infrastruktura pod vašom kontrolom",
          ],
          [
            "Poverenje za veće i B2B kupce",
            "Firme i kupci većih usluga retko odobravaju budžet samo na osnovu Instagram profila",
            "Profesionalni utisak, studije slučaja, podaci o firmi, mejl na domenu i pravni okviri",
          ],
          [
            "Trajanje sadržaja",
            "Objava živi od nekoliko sati do par dana pre nego što potone u feed-u",
            "Vodič ili stranica usluge može da donosi upite mesecima i godinama kroz pretragu",
          ],
          [
            "Merenje stvarnih upita",
            "Lajkovi, pregledi i rasuti komentari bez jasne veze sa potpisanim poslom",
            "Praćenje konverzija, izvora posete i kvalifikovanih upita iz forme ili telefona",
          ],
        ],
      },
    ],
  },
  {
    heading: "4 razloga zašto biznis bez sajta gubi ozbiljne kupce",
    paragraphs: [
      "Nije svaki pratilac na društvenim mrežama spreman da kupi odmah. Ali kada neko zaista traži rešenje problema — i spreman je da plati — ponaša se potpuno drugačije nego dok skroluje feed uveče.",
    ],
    blocks: [
      {
        type: "subsections",
        items: [
          {
            heading: "1. AI pretraga traži jasne činjenice, ne „pišite u DM za cenu“",
            paragraphs: [
              "Sve veći broj korisnika pretragu počinje pitanjem u Google AI Overviews-u, ChatGPT-u ili Perplexity-ju: „ko radi izradu nameštaja po meri u Beogradu“, „koliko košta komercijalni servis“ ili „koja firma nudi X sa isporukom“.",
              "Da bi vas AI asistent uopšte uzeo u obzir kao izvor i preporuku, mora da pronađe stabilne, javno dostupne tekstualne podatke: šta tačno radite, za koga, na kojoj lokaciji, po kojoj okvirnoj ceni i kako se zakazuje. Profil koji ključne informacije drži u slikama, Story objavama ili privatnim porukama za ovakvu pretragu praktično je nevidljiv.",
            ],
          },
          {
            heading: "2. Ozbiljni i B2B kupci proveravaju legitimitet van društvenih mreža",
            paragraphs: [
              "Za impulsivnu kupovinu od 15 evra Instagram je često dovoljan. Ali čim vrednost usluge ili proizvoda skoči na stotine ili hiljade evra — bilo da je reč o renoviranju, nameštaju po meri, B2B saradnji, edukaciji ili kompleksnijoj opremi — kupac prvo proverava Google i vaš sajt.",
              "Sopstveni domen, poslovni email na tom domenu, jasno objašnjen proces rada i stvarni primeri projekata (kao što su studije slučaja u našem portfoliju za Ilić Enterijer ili Anabela Bebi Opremu) prave razliku između „neke stranice na Instagramu“ i pouzdanog partnera.",
            ],
          },
          {
            heading: "3. Poslovanje na „iznajmljenoj zemlji“ nosi stvaran operativni rizik",
            paragraphs: [
              "Na društvenim mrežama ne posedujete ni publiku ni distribuciju. Promena algoritma preko noći može prepoloviti organski doseg, a pogrešna automatska suspenzija naloga, blokada reklamnog računa ili krađa profila zaustavljaju prodaju dok čekate odgovor podrške.",
              "Kada imate sopstveni sajt i eventualno email listu ili Google prisustvo, Instagram i TikTok postaju snažan izvor saobraćaja — ne jedina tačka pucanja vašeg biznisa.",
            ],
          },
          {
            heading: "4. Gubite sate na ista DM pitanja dok se kupac hladi",
            paragraphs: [
              "Ako svakog dana ručno odgovarate na „Pošto je?“, „Gde se nalazite?“, „Šta ulazi u paket?“ i „Kako da zakažem?“, vaš inbox zapravo glumi loš, spor web sajt.",
              "Dobro postavljen poslovni sajt odgovara na 80% ponavljajućih pitanja pre kontakta — a ako dodate i pametan AI asistent ili preglednu formu, do vas stižu kupci koji već znaju osnovne uslove i spremni su za dogovor.",
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "Tandem koji radi u 2027: mreže za pažnju, sajt za poverenje i upite",
    paragraphs: [
      "Poenta nije u tome da ugasite Instagram i TikTok ili da birate „ili jedno ili drugo“. Najzdraviji mali i srednji biznisi koriste društvene mreže i sajt u različitim fazama iste kupovne putanje.",
    ],
    blocks: [
      {
        type: "flow",
        items: [
          { label: "Korak 1 · Mreže", title: "Reels / TikTok gradi pažnju i prepoznatljivost" },
          { label: "Korak 2 · Pretraga", title: "Google i AI potvrđuju brend i uslugu na sajtu" },
          { label: "Korak 3 · Sajt", title: "Jasna ponuda, cene i dokazi uklanjaju sumnju" },
          { label: "Korak 4 · Upit", title: "Kvalifikovan kontakt stiže putem forme ili poziva" },
        ],
      },
      {
        type: "verdict",
        title: "Ključno pravilo za 2027. godinu",
        statement: "Društvene mreže donose pažnju koju iznajmljujete iz dana u dan; sajt pretvara tu pažnju — i buduće Google i AI pretrage — u trajnu imovinu vašeg biznisa.",
        note: "Što je vaša usluga skuplja, kompleksnija ili lokalno specifična, to sajt brže vraća uloženi budžet kroz kvalitetnije upite.",
      },
    ],
  },
  {
    heading: "Kada su mreže dovoljne, a kada vam je vreme za prvi sajt?",
    paragraphs: [
      "Ne mora svaki hobi ili projekat prvog dana da ulaže u kompleksan portal. Iskrena podela ispod pomaže da procenite da li ste u fazi testiranja ili vam nepostojanje sajta već košta klijente.",
      `Kada prelazite na sopstveni sajt, ne morate odmah ulaziti u veliki budžet: u NMark Designs-u izrada fokusirane landing stranice kreće od ${formatWebsiteStartingPrice("landing-page", "sr")}, kompletan poslovni sajt od ${formatWebsiteStartingPrice("business-website", "sr")}, osnovni tehnički SEO paket je ${formatAdditionalStartingPrice("seo", "sr").toLowerCase()}, a pouzdan hosting kreće ${formatCarePlanStartingPrice("hosting", "sr").toLowerCase()}.`,
    ],
    blocks: [
      {
        type: "comparison",
        items: [
          {
            title: "Kada su Instagram / TikTok za sada dovoljni",
            body: "U ranoj fazi ima smisla prvo potvrditi da tržište uopšte želi vašu ponudu pre većih ulaganja.",
            list: [
              "Tek testirate proizvod ili uslugu na malom uzorku kupaca.",
              "Imate ograničenu lokalnu ponudu niske cene gde se prodaja prirodno zatvara u dve poruke.",
              "Kapacitet vam je već popunjen i trenutno ne želite dodatne upite iz Google pretrage.",
            ],
          },
          {
            title: "Kada vam sajt hitno treba u 2027.",
            body: "Čim želite stabilan priliv kupaca koji vas traže po potrebi, a ne samo dok algoritam gura vaš poslednji video.",
            list: [
              "Kupci vas nalaze po usluzi i gradu („izrada kuhinja Beograd“, „servis klima“, „knjigovodstvo“).",
              "Imate više usluga, paketa ili pravila rada koja je teško objasniti u jednoj bio sekciji.",
              "Ciljate ozbiljnije klijente, B2B partnere ili kupce koji porede ponude preko Google-a i AI asistenata.",
              "Planirate Google Ads ili Meta kampanje ka jasnoj stranici za konverziju umesto ka DM sandučetu.",
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "Šta mora da ima prvi poslovni sajt koji prati Instagram i TikTok",
    paragraphs: [
      "Ako sa društvenih mreža prelazite na svoj prvi sajt, nemojte praviti digitalnu brošuru sa opštim frazama. Fokusirajte se na elemente koje odmah razumeju i posetilac sa telefona i Google / AI pretraživači.",
    ],
    blocks: [
      {
        type: "checklist",
        items: [
          "Jasan naslov na prvom ekranu: šta radite, za koga i na kom području (grad, država ili online).",
          "Posebne stranice ili jasno razdvojene sekcije za glavne usluge — bez mešanja svega u jedan pasus.",
          "Transparentan cenovni okvir ili objašnjenje od čega zavisi ponuda, kako biste filtrirali nerealne upite.",
          "Stvarne fotografije radova, proizvoda ili tima (slobodno prenesite najbolje dokaze koje već imate na mrežama).",
          "Brzo mobilno učitavanje, jer većina klikova sa Instagram i TikTok bio linkova dolazi sa telefona.",
          "Jednostavan put do kontakta: kratka forma, klikabilan telefon/WhatsApp i poslovni email na vašem domenu.",
          "Osnovni tehnički SEO i AI čitljivost: čist HTML, jedinstveni title i opis, sitemap i povezan Google Business Profile gde postoji fizička lokacija.",
        ],
      },
      {
        type: "linkList",
        title: "Korisni sledeći koraci na NMark Designs sajtu",
        items: [
          { label: "Koliko košta izrada web sajta u Srbiji 2026?", href: "/sr/blog/koliko-kosta-izrada-web-sajta-u-srbiji-2026/" },
          { label: "Da li AI može da pronađe i preporuči vaš biznis?", href: "/sr/blog/da-li-ai-moze-da-pronadje-vas-biznis/" },
          { label: "5 stvari koje lokalni biznis treba da popravi na početnoj stranici", href: "/sr/blog/homepage-checklist-za-lokalni-biznis/" },
          { label: "Cenovnik i paketi izrade web sajtova", href: "/sr/cenovnik/#packages" },
          { label: "Usluga izrade poslovnih web sajtova", href: "/sr/usluge/izrada-web-sajtova/" },
          { label: "Portfolio: primeri sajtova za domaće i strane klijente", href: "/sr/portfolio/" },
        ],
      },
    ],
  },
  {
    heading: "Najčešća pitanja",
    paragraphs: [],
    blocks: [
      {
        type: "faq",
        items: [
          {
            question: "Zar Google sada ne indeksira Instagram objave, pa mi sajt nije ni potreban?",
            answer: "Google i Bing mogu indeksirati javne fotografije i Reels objave sa profesionalnih Instagram naloga punoletnih korisnika (osim Story objava i privatnih poruka). Međutim, pojedinačna objava ne zamenjuje strukturisanu stranicu usluge, cenovnik, FAQ i jasne podatke o firmi na osnovu kojih Google i AI sistemi preporučuju pouzdane pružaoce usluga.",
          },
          {
            question: "Da li je Linktree ili bio stranica dovoljna zamena za web sajt?",
            answer: "Link-in-bio alat pomaže da rasporedite nekoliko linkova na profilu, ali ne gradi SEO autoritet na vašem domenu, nema prostor za objašnjenje ponude, studije slučaja ni ozbiljnu strukturu za AI pretragu.",
          },
          {
            question: "Ako imam mali budžet, šta prvo da napravim — sajt ili da ostanem samo na mrežama?",
            answer: `Ako tek testirate ideju, počnite na mrežama. Čim imate ponudu koja se prodaje i želite upite i mimo algoritma, fokusirana landing stranica (u NMark Designs-u od ${formatWebsiteStartingPrice("landing-page", "sr")}) ili poslovni sajt (od ${formatWebsiteStartingPrice("business-website", "sr")}) daje čistu bazu koja se kasnije lako širi.`,
          },
          {
            question: "Kako da povežem Instagram i TikTok sa novim sajtom da jedno drugo pojačava?",
            answer: "Postavite jasan link u bio ka konkretnoj stranici ponude ili kontakta umesto opšte početne strane, koristite iste stvarne primere radova u portfoliju na sajtu, a na sajtu obezbedite brz mobilni prikaz i jasan sledeći korak bez ponovnog objašnjavanja osnova.",
          },
          {
            question: "Koliko traje izrada prvog poslovnog sajta?",
            answer: "Za jasnu prezentaciju ili poslovni sajt bez složenih integracija proces je najbrži kada već imate osnovne tekstove, fotografije sa mreža i spisak usluga — tada u kratkom dogovoru definišemo strukturu i puštamo čist, brz sajt spreman za Google i AI pretragu.",
          },
        ],
      },
    ],
  },
];

const sectionsEn: readonly BlogSection[] = [
  {
    heading: "Do Google and AI search actually “see” Instagram and TikTok in 2027?",
    paragraphs: [
      "“Why do I need a website when I already get leads from Instagram and TikTok?” It remains one of the most common objections from small business owners, local service providers, clinics, and independent brands—and for years it felt reasonable whenever DMs kept coming in.",
      "The reality heading into 2027 is more nuanced: public photos and Reels from eligible Professional (Business and Creator) Instagram accounts owned by users 18+ can be indexed by search engines like Google and Bing when search visibility is enabled. TikTok videos also appear for selected queries.",
      "But an indexed social video is not the same thing as a structured, trustworthy source for AI recommendations or ready-to-buy customers. Instagram Stories, Highlights, DMs, and private or personal accounts stay out of search—and a short social caption rarely provides clear pricing, service scope, service area, and verification details. Google’s own generative AI documentation notes that AI Overviews and AI features rely on accessible, verifiable web content that directly answers user questions.",
    ],
    blocks: [
      {
        type: "cards",
        items: [
          {
            eyebrow: "What social does well",
            title: "Attention, proof of life, and reach",
            body: "Instagram and TikTok introduce your business to people who were not actively searching for you yet—through short video, behind-the-scenes work, and social proof.",
          },
          {
            eyebrow: "Where social stops",
            title: "Search intent, pricing, and AI shortlists",
            body: "When a buyer asks Google, ChatGPT, or Perplexity who to hire for a specific service and what it costs, profiles trapped behind “DM for price” are easy to skip.",
          },
          {
            eyebrow: "What an owned website adds",
            title: "Structure, trust, and lead ownership",
            body: "A website gives search engines and buyers dedicated service pages, clear pricing, case studies, direct contact paths, and full control that no algorithm update can erase.",
          },
        ],
      },
    ],
  },
  {
    heading: "Social profile vs. business website in 2027",
    paragraphs: [
      "Comparing a social-only presence against a dedicated business website shows exactly where enquiries leak when buyers move from casual scrolling to active purchasing.",
    ],
    blocks: [
      {
        type: "table",
        caption: "Social-only presence vs. a business website supported by social media",
        columns: ["Dimension", "Instagram / TikTok only", "Owned website (+ social as traffic)"],
        rows: [
          [
            "Google SEO & AI recommendations (GEO/AEO)",
            "Limited to scattered posts and short captions; lacks structured service pages and FAQs",
            "Dedicated service pages, answer-first copy, clear FAQs, and clean Schema.org markup",
          ],
          [
            "Pricing & scope clarity",
            "Often buried in Highlights or gated behind “DM for price”, frustrating comparison shoppers",
            "Clear starting prices, scope, and next steps available 24/7 without waiting on replies",
          ],
          [
            "Ownership & platform risk",
            "Rented land: organic reach shifts, ad-account flags, or account lockouts halt your pipeline",
            "Your own domain, content, code, and contact infrastructure under your control",
          ],
          [
            "High-ticket & B2B credibility",
            "Commercial buyers and higher-budget clients rarely approve vendors off a social feed alone",
            "Domain-based email, documented portfolio projects, transparent terms, and clear contact options",
          ],
          [
            "Content lifespan",
            "A post or Reel peaks in hours or days before disappearing down the feed",
            "A service page or guide compounds search and AI visibility for months and years",
          ],
          [
            "Measuring real leads",
            "Views and likes with weak attribution to actual qualified enquiries",
            "Trackable landing pages, form submissions, and direct contact actions",
          ],
        ],
      },
    ],
  },
  {
    heading: "4 reasons a social-only business loses serious buyers",
    paragraphs: [
      "Scrolling a social feed and hiring a business are two very different modes of buyer behavior. The moment intent shifts from browsing to buying, a profile without a website creates friction.",
    ],
    blocks: [
      {
        type: "subsections",
        items: [
          {
            heading: "1. AI search engines need structured facts, not “DM for details”",
            paragraphs: [
              "More buyers start their shortlist by asking Google AI Overviews, ChatGPT, or Perplexity specific questions: who handles commercial repairs in their area, what a service typically costs, and what the process looks like.",
              "To recommend your business accurately, AI retrieval systems look for stable, crawlable text covering what you do, who you serve, where you operate, starting prices, and how to book. An account that keeps answers inside Stories, image carousels, or DMs leaves machines guessing.",
            ],
          },
          {
            heading: "2. High-intent and B2B buyers verify legitimacy outside social apps",
            paragraphs: [
              "For a low-cost impulse purchase, an Instagram checkout or DM works fine. Once a project costs hundreds or thousands of dollars—whether it is commercial equipment, home services, custom manufacturing, or B2B consulting—buyers open Google to verify that you are an established, legitimate company.",
              "A fast website on your own domain, backed by real portfolio evidence (such as our US client projects like Cool Fridge Guys and Buy Pallet Jacks), closes the credibility gap before the first call.",
            ],
          },
          {
            heading: "3. Building exclusively on rented land is an avoidable business risk",
            paragraphs: [
              "You do not own your reach or distribution on any social platform. Sudden algorithm changes, false-positive account suspensions, or hijacked logins happen regularly—and when your entire customer pipeline lives inside one app, recovery takes days or weeks you cannot afford.",
              "When social channels point to your website and capture enquiries on your own infrastructure, an algorithm dip slows discovery instead of shutting down sales.",
            ],
          },
          {
            heading: "4. Your inbox becomes a slow substitute for a FAQ page",
            paragraphs: [
              "If you spend hours every week replying to the same DMs—“How much is it?”, “Do you serve my area?”, “What’s included?”—your inbox is doing the job of an absent website, slowly and manually.",
              "A clear business website answers routine questions up front so the enquiries landing in your inbox come from prospects who already understand your offer and starting prices.",
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "The winning 2027 tandem: social for attention, website for trust and leads",
    paragraphs: [
      "You do not have to choose between social media and a website. The strongest small businesses give each channel the job it performs best.",
    ],
    blocks: [
      {
        type: "flow",
        items: [
          { label: "Step 1 · Social", title: "Short video and posts earn attention and familiarity" },
          { label: "Step 2 · Search & AI", title: "Google and AI assistants verify services via your site" },
          { label: "Step 3 · Website", title: "Clear offer, pricing, and proof remove buyer hesitation" },
          { label: "Step 4 · Enquiry", title: "Qualified leads submit a brief or reach out directly" },
        ],
      },
      {
        type: "verdict",
        title: "The practical rule for 2027",
        statement: "Social media creates rented attention you have to earn again every day; your website turns that attention—and active search demand—into a durable business asset.",
        note: "The higher your average project value, the faster a clear website pays for itself by pre-qualifying serious clients.",
      },
    ],
  },
  {
    heading: "When social is enough vs. when it is time for your website",
    paragraphs: [
      "Not every side project needs a custom multi-page build on day one. The comparison below helps distinguish early testing from leaving real demand on the table.",
      `When you are ready to pair your social presence with a clean web presence, scope stays transparent at NMark Designs: a focused landing page starts from ${formatWebsiteStartingPrice("landing-page", "en")}, a full Business Website from ${formatWebsiteStartingPrice("business-website", "en")}, standalone technical SEO ${formatAdditionalStartingPrice("seo", "en").toLowerCase()}, and managed hosting ${formatCarePlanStartingPrice("hosting", "en").toLowerCase()}.`,
    ],
    blocks: [
      {
        type: "comparison",
        items: [
          {
            title: "When Instagram or TikTok alone can be enough",
            body: "Stay lean while you are still validating demand before committing to a full web build.",
            list: [
              "You are testing a new offer or local side hustle with a handful of early buyers.",
              "Transactions are low-ticket and naturally close in one or two quick messages.",
              "Your calendar is already full by referral and you do not want search traffic yet.",
            ],
          },
          {
            title: "When you need a website right now",
            body: "Invest as soon as you want consistent enquiries from people actively searching for what you do.",
            list: [
              "Prospects search Google or AI tools by service and location rather than knowing your handle.",
              "You sell multiple services, packages, or custom work that cannot fit cleanly into a link-in-bio.",
              "You want higher-value or B2B clients who check your domain and case studies before reaching out.",
              "You plan to run paid ads and need a fast, focused landing page instead of sending paid clicks to DMs.",
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "What your first business website should include alongside social media",
    paragraphs: [
      "Moving from social-only to your first real website does not mean writing vague corporate fluff. Focus on the essentials that convert mobile social visitors and help search and AI engines understand your business immediately.",
    ],
    blocks: [
      {
        type: "checklist",
        items: [
          "A plain-English first screen stating what you do, who you help, and where you operate.",
          "Dedicated sections or pages for each core service instead of bundling everything into one generic paragraph.",
          "Transparent starting prices or clear budget ranges to qualify prospects before they book a call.",
          "Real photos of your work, products, or team—repurpose the authentic proof already performing well on your feeds.",
          "Fast mobile performance, since most bio-link clicks from Instagram and TikTok arrive on phones.",
          "Frictionless contact paths: a short quote form, direct email on your own domain, and clickable phone details.",
          "Solid technical SEO and AI readability: semantic HTML, unique metadata, XML sitemap, and aligned local profile details.",
        ],
      },
      {
        type: "linkList",
        title: "Helpful next guides on NMark Designs",
        items: [
          { label: "How much does website development cost?", href: "/en/blog/koliko-kosta-izrada-web-sajta-u-srbiji-2026/" },
          { label: "Can AI Find and Recommend Your Business?", href: "/en/blog/da-li-ai-moze-da-pronadje-vas-biznis/" },
          { label: "5 homepage fixes local businesses should make first", href: "/en/blog/homepage-checklist-za-lokalni-biznis/" },
          { label: "Transparent website packages & pricing", href: "/en/pricing/#packages" },
          { label: "Business website development service", href: "/en/services/website-development/" },
          { label: "Portfolio: production client websites", href: "/en/portfolio/" },
        ],
      },
    ],
  },
  {
    heading: "Frequently asked questions",
    paragraphs: [],
    blocks: [
      {
        type: "faq",
        items: [
          {
            question: "Since Google can index public Instagram posts, isn’t that enough without a website?",
            answer: "Google and Bing can index public photos and Reels from eligible Professional accounts (excluding Stories and DMs). However, an individual Reel does not replace structured service pages, pricing tables, FAQs, and verified company details that Google and AI search tools rely on when recommending businesses.",
          },
          {
            question: "Is a Linktree or bio-link page a good enough substitute for a website?",
            answer: "Bio-link tools help route followers to a few destinations, but they do not build search authority on your own domain, cannot explain complex services or pricing clearly, and give AI search engines very little substance to cite.",
          },
          {
            question: "If I am on a tight budget, should I build a website now or stay on social only?",
            answer: `If you are still validating an idea, start on social media. Once your offer is proven and you want buyers finding you beyond daily posts, a focused landing page (starting from ${formatWebsiteStartingPrice("landing-page", "en")} at NMark Designs) or a Business Website (from ${formatWebsiteStartingPrice("business-website", "en")}) gives you a scalable foundation.`,
          },
          {
            question: "How should Instagram, TikTok, and my website work together?",
            answer: "Point your social bio and campaign links to a specific service or quote page rather than a generic dead end, bring your best real project photos onto your website portfolio, and ensure the site loads quickly on mobile so social visitors convert smoothly.",
          },
          {
            question: "How long does it take to launch a first business website?",
            answer: "If you already have service descriptions, real photos from your social channels, and a clear target audience, launching a clean, fast presentation or business website is straightforward—we align on structure first and ship a site built for mobile visitors, Google SEO, and AI discovery.",
          },
        ],
      },
    ],
  },
];

export const instagramTiktokVsWebsite2027 = {
  image: "/blog/instagram-tiktok-vs-sajt-2027-cover.webp",
  heroBackground: {
    image: "/blog/hero/instagram-tiktok-vs-sajt-2027-bg.webp",
    width: 1920,
    height: 820,
    position: "70% center",
  },
  width: 1024,
  height: 576,
  alt: {
    sr: "Ilustracija kontrasta između pretrpanog prikaza društvenih mreža na telefonu i čistog poslovnog web sajta na laptopu povezanog sa pretragom i AI otkrivanjem.",
    en: "Editorial illustration contrasting a cluttered smartphone social feed on the left with a clean structured business website on a laptop connected to search and AI discovery on the right.",
  },
  caption: {
    sr: "Društvene mreže donose pažnju u trenutku; sopstveni sajt donosi Google i AI vidljivost, poverenje i kontrolu nad upitima.",
    en: "Social media captures attention in the moment; an owned website provides Google and AI visibility, buyer trust, and control over enquiries.",
  },
  topic: { sr: "Sajt vs. društvene mreže", en: "Website vs. social media" },
  answer: {
    sr: "Javne objave i Reels snimci sa profesionalnih Instagram naloga danas mogu da se pojave na Google-u, ali društvene mreže i dalje ne zamenjuju poslovni sajt. Bez sopstvenog domena, jasnih stranica usluga i transparentnih cena ostajete nevidljivi za AI preporuke i zavisite od iznajmljene platforme, dok ozbiljni kupci potvrdu poverenja i dalje traže na sajtu.",
    en: "Public posts and Reels from eligible Professional Instagram accounts can now appear on Google, yet social profiles still do not replace a business website. Without your own domain, structured service pages, and clear pricing, AI search tools struggle to recommend you, higher-value buyers hesitate, and your entire pipeline stays exposed to platform reach shifts.",
  },
  sections: { sr: sectionsSr, en: sectionsEn },
  sources: [
    { label: "Google Search Central — Optimizing for generative AI features", href: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
    { label: "Google Search Central — AI features and your website", href: "https://developers.google.com/search/docs/appearance/ai-features" },
    { label: "Google Search Central — SEO Starter Guide", href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
    { label: "Google Search Central — Creating helpful, reliable, people-first content", href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
    { label: "OpenAI — Crawlers documentation", href: "https://developers.openai.com/api/docs/bots" },
    { label: "Instagram Help Center — Official help resources", href: "https://help.instagram.com/" },
  ],
  cta: {
    sr: {
      title: "Spremni da povežete društvene mreže sa sajtom koji donosi upite?",
      description: "Pošaljite link vašeg Instagram ili TikTok profila i kratak opis usluga. Predložićemo najpraktičniju strukturu prvog sajta ili landing stranice koja prati vaše mreže i hvata Google i AI pretragu.",
      label: "Zatražite predlog sajta",
      secondaryLabel: "Pogledajte pakete i cene",
      secondaryHref: "/sr/cenovnik/#packages",
    },
    en: {
      title: "Ready to pair your social media with a website built to convert?",
      description: "Share your Instagram or TikTok handle and a short overview of what you sell. We will outline a clean, mobile-fast website or landing page designed for real buyers, Google SEO, and AI search.",
      label: "Request a website plan",
      secondaryLabel: "View packages & pricing",
      secondaryHref: "/en/pricing/#packages",
    },
  },
} satisfies Editorial;
