import type { BlogSection } from "@/content/blog";
import type { Editorial } from "@/content/blog-editorial";
import {
  formatAdditionalStartingPrice,
  formatCarePlanStartingPrice,
  formatWebsiteStartingPrice,
} from "@/content/pricing";

const sectionsSr: readonly BlogSection[] = [
  {
    heading: "Šta je vibe coding i zašto radi tako dobro za prvi prototip?",
    paragraphs: [
      "Vibe coding opisuje način izrade softvera i sajtova u kojem opisujete cilj prirodnim jezikom, dok AI alati poput Lovable-a, Bolt.new-a, v0 ili AI asistenata u editoru generišu interfejs, logiku i strukturu projekta. Za razliku od klasičnog pisanja koda od nule, za jedno popodne možete dobiti klikabilan ekran, formu i povezanu bazu podataka.",
      "Ta brzina nije marketing — ona je stvarna prednost u fazi istraživanja ideje. Kada želite da proverite da li korisnici razumeju ponudu, pokažete prototip investitoru ili napravite jednostavan interni alat za mali tim, prompt-vođeni alati štede dane inicijalnog posla.",
      "Problem nastaje tek kada se isti prototip bez ozbiljne tehničke provere proglasi gotovim poslovnim sajtom ili produkcijskom web aplikacijom. Granica između „radi na mom ekranu“ i „bezbedno radi za stvarne kupce i pretraživače“ i dalje traži inženjersku disciplinu.",
    ],
    blocks: [
      {
        type: "cards",
        items: [
          {
            eyebrow: "Kada radi odlično",
            title: "Brza validacija i prototip",
            body: "Testiranje ideje, vizuelnog toka, jednostavne landing stranice za proveru interesovanja ili internog alata bez osetljivih podataka.",
          },
          {
            eyebrow: "Najčešći realni scenario",
            title: "Hibridni pristup (AI + developer)",
            body: "AI alat ubrzava početni nacrt i komponente, a developer zatim sređuje arhitekturu, bezbednost, SEO, brzinu i održavanje u GitHub repozitorijumu.",
          },
          {
            eyebrow: "Kada preskočiti AI sandbox",
            title: "Ključni kanal prodaje i aplikacije",
            body: "Poslovni sajtovi koji žive od organske pretrage, web prodavnice, klijentski portali i sistemi sa naplatom, korisničkim ulogama i integracijama.",
          },
        ],
      },
    ],
  },
  {
    heading: "„Radi u preview-u“ nije isto što i spremno za produkciju",
    paragraphs: [
      "Većina vlasnika biznisa procenjuje vibe-coded sajt po jedinom kriterijumu koji vidi: otvorio sam link, dizajn izgleda uredno i dugme radi kada kliknem. Taj test proverava samo srećan put (happy path) jednog korisnika.",
      "Produkcija uključuje sve ono što se u preview-u ne vidi odmah: nepoznate posetioce koji testiraju slabe tačke baze, pretraživače i AI botove koji čitaju HTML, mobilne mreže, neočekivane unose u formama i izmene koje ćete tražiti za tri meseca.",
    ],
    blocks: [
      {
        type: "table",
        caption: "Ključne razlike između vibe-coded preview verzije i produkcijskog poslovnog sajta",
        columns: ["Oblast", "Sajt „za vikend“ u preview-u", "Produkcijski poslovni sajt"],
        rows: [
          [
            "Bezbednost i pristup",
            "Često se oslanja na podrazumevana podešavanja baze i klijentske provere u interfejsu",
            "Server-side validacija, proverena RLS pravila po tabeli i kontrola vlasništva nad podacima",
          ],
          [
            "SEO i AI vidljivost",
            "Generički naslovi, rizik od client-side renderinga, soft 404 ruta i slabog internog linkovanja",
            "Čist serverski ili statički HTML, jedinstveni meta podaci, canonical URL-ovi, sitemap i jasna ponuda",
          ],
          [
            "Forme, mejlovi i naplata",
            "Radi na jednom testnom unosu; greške mreže, spam i webhook neuspesi često nisu pokriveni",
            "Validacija na serveru, zaštita od zloupotrebe, stabilna isporuka upita i obrada grešaka",
          ],
          [
            "Vlasništvo i infrastruktura",
            "Kod i runtime često ostaju vezani za sandbox nalog, preview domen i platformska ograničenja",
            "Čist Git repozitorijum, sopstveni domen, odvojen staging/produkcija i kontrolisani env ključevi",
          ],
          [
            "Održavanje posle objave",
            "Svaki novi prompt može nenamerno pokvariti postojeću sekciju bez jasnog traga",
            "Modularne komponente, tipovi, automatske provere i predvidiv proces izmena",
          ],
        ],
      },
    ],
  },
  {
    heading: "5 mesta na kojima AI sajt „za vikend“ najčešće puca u produkciji",
    paragraphs: [
      "Moderne platforme poput Lovable-a i Bolt.new-a u 2026. jesu napredovale: nude GitHub sinhronizaciju, ugrađene bezbednosne provere pred objavu i alate za osnovni SEO pregled. Uprkos tome, pet grupa problema se uporno ponavlja čim projekat izađe pred stvarne korisnike.",
    ],
    blocks: [
      {
        type: "subsections",
        items: [
          {
            heading: "1. Bezbednost baze, RLS pravila i logika autorizacije",
            paragraphs: [
              "Kada AI poveže frontend sa bazom poput PostgreSQL/Supabase-a, model optimizuje za to da ekran proradi, ne da izdrži zlonamerni zahtev. U praksi to dovodi do zaboravljenog Row Level Security (RLS) pravila, preširokih dozvola za javnu (anon) ulogu ili provere prava koja postoji samo u React interfejsu, ali ne i na serveru.",
              "Ugrađeni skeneri mogu otkriti očigledne propuste — recimo tabelu bez uključenog RLS-a ili ključ ostavljen u javnom kodu — ali ne razumeju vašu poslovnu logiku. Problem poznat u OWASP API Security listi kao Broken Object Level Authorization (BOLA) nastaje kada prijavljeni korisnik promenom ID-ja u zahtevu pročita ili izmeni tuđi upit, fakturu ili nalog. Takvu grešku otkriva samo ciljana provera koda i dozvola.",
            ],
            list: [
              "Svaka izložena tabela mora imati uključena i testirana RLS pravila za SELECT, INSERT, UPDATE i DELETE.",
              "Tajni API ključevi (plaćanje, email servisi, AI modeli) smeju živeti isključivo na serveru, nikad u browser bundle-u.",
              "Uloge i prava korisnika moraju se proveravati na serveru pre svake osetljive radnje.",
            ],
          },
          {
            heading: "2. JavaScript SEO, soft 404 greške i slaba arhitektura stranica",
            paragraphs: [
              "Google obrađuje JavaScript sajtove u tri faze: preuzimanje sirovog HTML-a, naknadno renderovanje u Chromium okruženju i tek zatim indeksiranje. Ako je vibe-coded aplikacija ostala kao čista client-side SPA aplikacija, pretraživač i deo AI botova u prvom odgovoru vide gotovo prazan HTML omotač.",
              "Čak i kada platforma nudi pre-rendering ili noviji SSR okvir, česti problemi su duplirani title i meta opisi, nepostojeće rute koje vraćaju HTTP 200 umesto pravog 404 statusa (soft 404), navigacija napravljena preko JavaScript onClick događaja umesto pravih linkova i stranice usluga bez jasnog sadržaja. Automatski „SEO fix“ jednim klikom ne zamenjuje informacijsku arhitekturu, hijerarhiju naslova i interne veze između usluga, dokaza rada i kontakta.",
            ],
          },
          {
            heading: "3. Skriveni troškovi: petlje ispravljanja promptovima i regresije",
            paragraphs: [
              "Početna cena alata deluje zanemarljivo u odnosu na angažovanje developera. Ali model naplate kroz kredite ili tokene brzo menja računicu čim projekat postane složeniji od nekoliko statičnih sekcija.",
              "Tipičan obrazac izgleda ovako: tražite izmenu kontakt forme, AI usput promeni header na mobilnom; ispravite header, prestane da radi filter u katalogu. Bez jasne strukture fajlova i testova trošite sate i kredite na krpljenje regresija, a kod postaje sve teži za razumevanje — i za model i za čoveka.",
            ],
          },
          {
            heading: "4. Zamka GitHub eksporta: kod je izvezen, ali produkcija nije podešena",
            paragraphs: [
              "Mnogi timovi računaju da je GitHub eksport jednostavan izlaz: „napravićemo u AI alatu, pa ćemo prebaciti na naš hosting“. Eksport koda jeste koristan korak, ali izvezeni repozitorijum nije kompletna produkcijska infrastruktura.",
              "Pri selidbi na Vercel, VPS ili drugi hosting potrebno je ručno preneti i odvojiti environment promenljive, proveriti da .env nikada nije završio u git istoriji, rotirati kompromitovane ključeve, ažurirati OAuth redirect i CORS adrese sa preview domena na stvarni domen, povezati DNS, SSL, slanje transakcionih mejlova i webhook potpise za plaćanja.",
            ],
          },
          {
            heading: "5. Pristupačnost, performanse na telefonu i izostanak testova",
            paragraphs: [
              "Vibe-coded interfejsi često izgledaju bogato na desktop monitoru, ali nose višak biblioteka, neoptimizovane slike, loš kontrast teksta, lažna dugmad napravljena od div elemenata i horizontalno prelivanje na manjim telefonima.",
              "Još važnije, kada nema osnovnih automatskih provera, nećete znati da kontakt forma ne šalje poruku ili da je mobilni meni prestao da se otvara sve dok vam klijent ne javi — ili dok tiho ne ode kod konkurencije.",
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "Kako izgleda zdrav hibridni proces: od prototipa do pouzdanog sajta",
    paragraphs: [
      "Najbolji rezultat u 2026. retko nastaje tako što odbacite AI alate ili tako što im slepo prepustite produkciju. Ako već imate ideju koju želite brzo da vidite na ekranu, koristite AI tamo gde je najbrži, a inženjersku proveru uvedite pre nego što na sajt usmerite oglase, SEO trud i prave kupce.",
    ],
    blocks: [
      {
        type: "flow",
        items: [
          { label: "Faza 1", title: "Prototip i potvrda toka u AI alatu" },
          { label: "Faza 2", title: "Eksport u GitHub i tehnički audit koda" },
          { label: "Faza 3", title: "Očvršćavanje bezbednosti, SSR/SEO-a i brzine" },
          { label: "Faza 4", title: "Produkcijski deploy, provere i održavanje" },
        ],
      },
      {
        type: "verdict",
        title: "Praktično pravilo za vlasnike biznisa",
        statement: "Vibe coding je odličan način da brže dođete do jasnog zahteva i prvog nacrta — ali produkcija i dalje zahteva odgovornog developera koji razume kod, bazu, SEO i infrastrukturu.",
        note: "Ako sajt treba da donosi upite preko Google-a i AI pretrage ili čuva podatke korisnika, preskakanje tehničke provere obično samo odlaže i poskupljuje popravku.",
      },
    ],
  },
  {
    heading: "Doraditi izvezeni kod ili ga napraviti čisto iz početka?",
    paragraphs: [
      "Kada klijent donese projekat iz Lovable-a, Bolt-a ili v0, prvo pitanje nije „da li je AI loš?“, već šta je racionalnije za budžet i dugoročno održavanje. Odgovor zavisi od toga koliko je baza koda čista i koliko je sajt važan za pretragu i rast.",
    ],
    blocks: [
      {
        type: "comparison",
        items: [
          {
            title: "Kada ima smisla doraditi postojeći kod",
            body: "Dobar izbor kada je prototip mali, kod je relativno uredan i već postoji jasna struktura koju treba tehnički zaključati.",
            list: [
              "Aplikacija ima jasan, ograničen obim (npr. interni alat ili rani MVP za manju grupu korisnika).",
              "GitHub repozitorijum nema nagomilane kontradiktorne zakrpe iz desetina promptova.",
              "Potrebno je urediti RLS pravila, env promenljive, validaciju, osnovne testove i produkcijski deploy.",
              "SEO nije primarni kanal akvizicije ili je okvir već podešen za serversko renderovanje.",
            ],
          },
          {
            title: "Kada je jeftinije uraditi čistu izradu u Next.js-u",
            body: "Isplativije kada je prototip poslužio kao vizuelna specifikacija, ali njegova osnova koči SEO, brzinu i buduće izmene.",
            list: [
              "Poslovni sajt ili web shop koji mora da rangira na Google-u i bude čitljiv AI pretraživačima.",
              "Kod je nastao kao klijentski SPA bez prave strukture ruta, metapodataka i lokalizacije.",
              "Svaka izmena lomi nepovezane delove interfejsa i duplira logiku kroz desetine fajlova.",
              "Želite brz, održiv Next.js temelj sa jasnim vlasništvom i predvidivim troškovima održavanja.",
            ],
          },
        ],
      },
      {
        type: "linkList",
        title: "Povezani vodiči na NMark Designs blogu",
        items: [
          { label: "Da li sajt napravljen uz pomoć AI alata može da se rangira na Google-u?", href: "/sr/blog/google-ai-sadrzaj-2026-chatgpt-seo/" },
          { label: "WordPress ili Next.js u 2026: šta je bolji izbor za poslovni web sajt?", href: "/sr/blog/wordpress-vs-nextjs-poslovni-sajt/" },
          { label: "Da li AI može da pronađe i preporuči vaš biznis?", href: "/sr/blog/da-li-ai-moze-da-pronadje-vas-biznis/" },
        ],
      },
    ],
  },
  {
    heading: "Realni obim i troškovi: vikend eksperiment naspram poslovnog sajta",
    paragraphs: [
      "Vibe coding je smanjio trošak da vidite prvu verziju ideje na ekranu, ali nije ukinuo posao potreban da sajt bude bezbedan, brz i spreman za pretragu. Zato je najkorisnije da unapred razdvojite budžet za eksperiment od budžeta za ozbiljan poslovni kanal.",
      `U NMark Designs-u jasne polazne tačke pomažu da lakše uporedite opcije: izrada landing stranice kreće od ${formatWebsiteStartingPrice("landing-page", "sr")}, poslovnog sajta od ${formatWebsiteStartingPrice("business-website", "sr")}, redizajn postojećeg rešenja je ${formatAdditionalStartingPrice("redesign", "sr").toLowerCase()}, tehnički SEO audit i optimizacija su ${formatAdditionalStartingPrice("seo", "sr").toLowerCase()}, dok Basic Care održavanje kreće ${formatCarePlanStartingPrice("basic-care", "sr").toLowerCase()}. Namenske web aplikacije i složenije dorade izvezenog koda procenjuju se prema stvarnom stanju repozitorijuma i obimu funkcionalnosti.`,
      "Ako već imate prototip iz Lovable-a, Bolt-a ili v0, on nije bačeno vreme — naprotiv, skraćuje dogovor oko izgleda i toka korisnika jer umesto opštih skica odmah vidimo šta želite da postignete.",
    ],
    blocks: [
      {
        type: "linkList",
        title: "Usluge i transparentan pregled obima",
        items: [
          { label: "Cenovnik: paketi izrade sajtova i dodatne usluge", href: "/sr/cenovnik/#packages" },
          { label: "Custom web aplikacije i namenski razvoj", href: "/sr/usluge/custom-web-aplikacije/" },
          { label: "SEO i optimizacija brzine sajta", href: "/sr/usluge/seo-i-optimizacija-brzine/" },
          { label: "Portfolio: primeri produkcijskih projekata", href: "/sr/portfolio/" },
        ],
      },
    ],
  },
  {
    heading: "Produkcijska checklista pre nego što vibe-coded sajt pustite na domen",
    paragraphs: [
      "Pre nego što povežete sopstveni domen, pustite kampanju ili pozovete prve klijente na aplikaciju napravljenu kroz vibe coding, prođite ovu minimalnu tehničku proveru. Svaka stavka rešava realan izvor štete ili izgubljenih upita.",
    ],
    blocks: [
      {
        type: "checklist",
        items: [
          "Proverite da li je na svakoj tabeli baze uključen Row Level Security (RLS) i ručno testirajte pristup bez prijave i sa drugim nalogom.",
          "Pretražite frontend kod i git istoriju za eventualno izložene API ključeve, pa osetljive operacije prebacite na server.",
          "Otvorite URL Inspection u Google Search Console-u i proverite renderovani HTML, title, meta opis, canonical i status za nepostojeće stranice (pravi 404).",
          "Proverite da navigacija koristi prave HTML linkove (<a href>) umesto skrivenih JavaScript klikova i da postoji uredan sitemap.xml.",
          "Testirajte sajt na uskom telefonu (375 px), tabletu i tastaturom (Tab navigacija, fokus stanja, čitljiv kontrast i alt tekst slika).",
          "Prođite kontakt formu, prijavu i naplatu sa namernim greškama (prazna polja, prekid mreže, dupli klik) i potvrdite isporuku mejlova i webhook-ova.",
          "Postavite odvojene produkcijske environment promenljive, ispravne OAuth/CORS domene i proverite da preview okruženje nije indeksirano (noindex).",
          "Dodajte makar osnovnu automatsku proveru (build, TypeScript, lint i kritične korisničke putanje) pre svakog budućeg deploy-a.",
        ],
      },
    ],
  },
  {
    heading: "Česta pitanja o vibe coding-u, Lovable-u i Bolt-u",
    paragraphs: [],
    blocks: [
      {
        type: "faq",
        items: [
          {
            question: "Da li je sajt napravljen u Lovable-u ili Bolt.new-u dovoljno dobar za pravi biznis?",
            answer: "Može biti dobra polazna tačka za prototip ili jednostavnu prezentaciju ako su provereni bezbednost, domen, renderovanje HTML-a i put do upita. Za ozbiljan poslovni sajt koji zavisi od Google i AI pretrage, ili aplikaciju sa podacima korisnika i naplatom, sam prototip bez tehničkog pregleda i dorade najčešće nije dovoljan.",
          },
          {
            question: "Zašto vibe-coded sajtovi često imaju problem sa Google SEO-om?",
            answer: "Najčešći razlozi nisu „kazna zbog AI-ja“, već tehnička osnova: oslanjanje na client-side rendering, generički ili duplirani meta podaci, soft 404 rute, slaba hijerarhija naslova i sadržaj fokusiran samo na vizuelne blokove umesto na konkretna pitanja kupaca.",
          },
          {
            question: "Zar ugrađeni bezbednosni skener u AI alatu ne rešava bezbednost?",
            answer: "Automatski skener pomaže da uhvatite osnovne propuste, poput zaboravljenog RLS-a ili poznatog ranjivog paketa. On ne može pouzdano da proveri poslovnu logiku — na primer, da li jedan korisnik može da vidi tuđe podatke promenom parametra zahteva ili da li webhook plaćanja pravilno potvrđuje status na serveru.",
          },
          {
            question: "Mogu li da izvezem kod iz Lovable-a ili Bolt-a i predam ga developeru?",
            answer: "Da, oba alata podržavaju sinhronizaciju ili eksport u GitHub. Developer tada može da pregleda repozitorijum i proceni da li je brže i sigurnije očvrstiti postojeći kod ili iskoristiti prototip kao preciznu specifikaciju za čist Next.js projekat.",
          },
          {
            question: "Koliko košta da proverite moj AI prototip ili ga prebacite u produkciju?",
            answer: `To zavisi od stanja koda i toga da li je reč o poslovnom sajtu ili aplikaciji sa bazom i nalozima. U NMark Designs-u tehnički SEO pregled kreće ${formatAdditionalStartingPrice("seo", "sr").toLowerCase()}, redizajn i sređivanje postojećeg sajta ${formatAdditionalStartingPrice("redesign", "sr").toLowerCase()}, a izrada čistog poslovnog sajta od ${formatWebsiteStartingPrice("business-website", "sr")}. Za custom aplikacije i doradu repozitorijuma dajemo procenu posle uvida u projekat.`,
          },
        ],
      },
    ],
  },
];

const sectionsEn: readonly BlogSection[] = [
  {
    heading: "What is vibe coding, and why does it work so well for a first prototype?",
    paragraphs: [
      "Vibe coding describes building websites and software by guiding AI tools in natural language—using platforms such as Lovable, Bolt.new, v0, or AI-assisted editors—to generate layouts, UI flows, and backend scaffolding. Instead of writing everything from scratch, you can put a clickable interface, a form, and a connected database on screen in an afternoon.",
      "That speed is real, and it shines during discovery. When you want to test whether customers understand an offer, walk an investor through a flow, or build a lightweight internal utility for a small team, prompt-driven builders compress days of initial setup into hours.",
      "Trouble begins when the same weekend prototype is treated as a finished production website or customer-facing application without engineering review. The gap between “it works when I click around in preview” and “it stays secure, crawlable, and maintainable under real traffic” still requires deliberate engineering.",
    ],
    blocks: [
      {
        type: "cards",
        items: [
          {
            eyebrow: "Where it shines",
            title: "Fast validation and prototypes",
            body: "Testing a product idea, validating a user flow, launching a quick proof-of-concept, or building an internal helper with low risk.",
          },
          {
            eyebrow: "Most practical path",
            title: "Hybrid workflow (AI + engineer)",
            body: "Use AI builders to align quickly on layout and scope, then bring the repository into GitHub for security hardening, SSR/SEO, performance, and clean deployment.",
          },
          {
            eyebrow: "Where custom dev wins",
            title: "Revenue-critical sites and apps",
            body: "Business websites that rely on Google and AI search visibility, e-commerce storefronts, client portals, and apps with user roles, billing, or integrations.",
          },
        ],
      },
    ],
  },
  {
    heading: "“Works in preview” is not the same as production-ready",
    paragraphs: [
      "Most non-technical founders judge a vibe-coded project by what they can see: the preview URL loads, the layout looks modern, and clicking the primary button produces the expected screen. That only verifies a single user walking the happy path.",
      "Production introduces everything a quick demo hides: untrusted visitors probing database endpoints, search and AI crawlers parsing raw HTML, slow mobile networks, edge-case form inputs, and feature requests three months after launch.",
    ],
    blocks: [
      {
        type: "table",
        caption: "Key differences between a weekend preview build and a production business website",
        columns: ["Area", "Weekend preview build", "Production business website"],
        rows: [
          [
            "Security and access control",
            "Often relies on default database rules and UI-only checks in the browser",
            "Server-side validation, verified per-table RLS policies, and object-level ownership checks",
          ],
          [
            "SEO and AI discoverability",
            "Risk of client-side rendering gaps, duplicate metadata, soft 404 routes, and thin page hierarchy",
            "Server-rendered or static HTML, unique titles/canonicals, clean sitemap, and clear service pages",
          ],
          [
            "Forms, email and payments",
            "Works on a single test submission; spam, retries, network drops, and webhook failures go unhandled",
            "Server validation, abuse controls, verified email delivery, and resilient error handling",
          ],
          [
            "Ownership and infrastructure",
            "Code and runtime frequently stay coupled to sandbox accounts, preview domains, and platform limits",
            "Clean Git repository, custom domain, separated staging/production, and managed environment secrets",
          ],
          [
            "Post-launch maintenance",
            "Each new prompt risks silently breaking an unrelated screen with no regression safety net",
            "Modular components, strict types, automated checks, and predictable ongoing updates",
          ],
        ],
      },
    ],
  },
  {
    heading: "5 places where a weekend vibe-coded website breaks in production",
    paragraphs: [
      "Platforms such as Lovable and Bolt.new have matured significantly in 2026: they offer GitHub synchronization, pre-publish security checks, and built-in SEO review tools. Even with those guardrails, five failure patterns repeatedly show up once a project faces real users.",
    ],
    blocks: [
      {
        type: "subsections",
        items: [
          {
            heading: "1. Database security, RLS policies, and broken authorization",
            paragraphs: [
              "When an AI generator wires a frontend to PostgreSQL or Supabase, it optimizes for getting data on screen rather than defending against an adversarial caller. Common mistakes include missing Row Level Security (RLS) policies, overly permissive anonymous/authenticated rules, or permission checks enforced only in frontend components instead of on the server.",
              "Automated pre-publish scanners can flag obvious misconfigurations—such as an unprotected table or a leaked key—but they cannot verify your business rules. OWASP API Security highlights Broken Object Level Authorization (BOLA) as a top risk: a logged-in user swaps an ID in a request and reads or edits someone else’s enquiry, invoice, or record. Catching that requires deliberate code and permission review.",
            ],
            list: [
              "Enable and explicitly test RLS policies on every exposed table for SELECT, INSERT, UPDATE, and DELETE.",
              "Keep secret API keys (payments, email providers, AI APIs) strictly server-side—never in client bundles.",
              "Enforce user roles and ownership checks on the server before any sensitive mutation.",
            ],
          },
          {
            heading: "2. JavaScript SEO, soft 404s, and weak site architecture",
            paragraphs: [
              "Google processes JavaScript-heavy websites in three stages: crawling raw HTML, queuing pages for Chromium rendering, and then indexing the rendered DOM. If a vibe-coded app ships as a pure client-side SPA, crawlers and many AI retrieval bots first receive an almost empty shell.",
              "Even when a builder adds pre-rendering or an SSR framework, recurring SEO gaps include duplicated titles and descriptions, missing pages returning HTTP 200 instead of a real 404 (soft 404s), navigation wired to JavaScript click handlers instead of real anchor links, and visual landing blocks without clear service explanations. A one-click SEO fixer cannot replace intentional information architecture, semantic headings, and internal linking.",
            ],
          },
          {
            heading: "3. Hidden costs: prompt debugging loops and regressions",
            paragraphs: [
              "An entry-level monthly builder plan looks inexpensive next to hiring a developer. Once a site grows beyond a handful of static sections, credit- or token-based pricing quickly shifts the math.",
              "A familiar cycle sets in: you prompt a fix for the contact form, and the mobile header breaks; you fix the header, and a catalog filter stops updating. Without clear module boundaries or tests, hours and credits disappear into fixing regressions while the codebase becomes harder for both the model and a human developer to untangle.",
            ],
          },
          {
            heading: "4. The GitHub export gap: exported code is not configured production",
            paragraphs: [
              "Many teams assume GitHub export is an effortless escape hatch: prototype in an AI builder, then move straight to independent hosting. Exporting the repository is genuinely valuable, yet raw source code is only one piece of a production setup.",
              "Moving to Vercel, a VPS, or managed infrastructure still requires mapping environment variables safely, verifying that .env files were never committed to Git history, rotating exposed credentials, updating OAuth redirect URLs and CORS origins from preview links to your production domain, and configuring DNS, SSL, transactional email, and payment webhooks.",
            ],
          },
          {
            heading: "5. Accessibility, mobile performance, and zero automated tests",
            paragraphs: [
              "Vibe-coded UIs often look polished on a wide desktop screen while shipping oversized bundles, unoptimized assets, low-contrast text, clickable div elements instead of semantic buttons, and horizontal overflow on narrower mobile screens.",
              "Just as important, without basic automated checks you will not notice that a contact form stopped delivering leads or a mobile menu stopped opening until a customer complains—or quietly moves on to a competitor.",
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "What a practical hybrid workflow looks like: from prototype to reliable site",
    paragraphs: [
      "The strongest results in 2026 rarely come from rejecting AI tools or handing production over to them blindly. If you want to visualize an idea quickly, let AI accelerate the prototype—then introduce engineering review before you send paid traffic, SEO investment, or real customer data to the domain.",
    ],
    blocks: [
      {
        type: "flow",
        items: [
          { label: "Stage 1", title: "Prototype and validate the user flow with AI" },
          { label: "Stage 2", title: "Export to GitHub and run a technical audit" },
          { label: "Stage 3", title: "Harden security, SSR/SEO, accessibility and speed" },
          { label: "Stage 4", title: "Deploy to production with checks and maintenance" },
        ],
      },
      {
        type: "verdict",
        title: "A practical rule for business owners",
        statement: "Vibe coding is a fast way to sharpen requirements and build a clickable first draft—but production still needs an accountable developer who owns the code, database rules, SEO, and infrastructure.",
        note: "When a website is expected to win search and AI enquiries or handle customer data, skipping technical hardening usually delays and multiplies the cost of fixing it.",
      },
    ],
  },
  {
    heading: "Should you harden the exported code or rebuild cleanly?",
    paragraphs: [
      "When a client brings a project built in Lovable, Bolt.new, or v0, the right question is not whether AI tools are good or bad—it is which path makes the most sense for budget, risk, and long-term maintenance. The decision comes down to codebase cleanliness and how much the site depends on organic search.",
    ],
    blocks: [
      {
        type: "comparison",
        items: [
          {
            title: "When hardening the exported code makes sense",
            body: "A practical choice when the prototype is focused, the exported repository is reasonably clean, and the core architecture fits your goal.",
            list: [
              "The app has a contained scope, such as an internal tool or an early MVP for a small user group.",
              "The GitHub repository is not buried in conflicting prompt patches across dozens of files.",
              "The main work is auditing RLS policies, isolating secrets, adding validation/tests, and configuring production hosting.",
              "Organic search is secondary, or the stack already renders clean server-side HTML.",
            ],
          },
          {
            title: "When rebuilding cleanly in Next.js costs less",
            body: "Usually the smarter move when the prototype served well as a visual spec, but its underlying structure slows down SEO and future edits.",
            list: [
              "A business website or online store that needs strong Google rankings and clear AI search citations.",
              "The export is a client-side SPA lacking proper routing, localized metadata, and semantic structure.",
              "Small edits keep breaking unrelated screens because state and styles are tangled together.",
              "You want a fast, maintainable Next.js foundation with clear ownership and predictable upkeep.",
            ],
          },
        ],
      },
      {
        type: "linkList",
        title: "Related guides on the NMark Designs blog",
        items: [
          { label: "Can an AI-Built Website Rank on Google?", href: "/en/blog/google-ai-sadrzaj-2026-chatgpt-seo/" },
          { label: "WordPress or Next.js in 2026: Which Is Better for a Business Website?", href: "/en/blog/wordpress-vs-nextjs-poslovni-sajt/" },
          { label: "Can AI Find and Recommend Your Business?", href: "/en/blog/da-li-ai-moze-da-pronadje-vas-biznis/" },
        ],
      },
    ],
  },
  {
    heading: "Realistic scope and costs: weekend prototype vs. production business site",
    paragraphs: [
      "Vibe coding lowered the cost of putting a first version on screen, not the engineering work required to make a website secure, fast, and discoverable. Separating your experimentation budget from your production budget avoids expensive surprises later.",
      `At NMark Designs, transparent starting points make options easy to compare: Landing Page builds start from ${formatWebsiteStartingPrice("landing-page", "en")}, Business Websites from ${formatWebsiteStartingPrice("business-website", "en")}, Website Redesigns ${formatAdditionalStartingPrice("redesign", "en").toLowerCase()}, technical SEO audits and optimization ${formatAdditionalStartingPrice("seo", "en").toLowerCase()}, and Basic Care maintenance ${formatCarePlanStartingPrice("basic-care", "en").toLowerCase()}. Custom web applications and exported-code hardening are scoped after reviewing the actual repository and requirements.`,
      "If you already built a prototype in Lovable, Bolt.new, or v0, that work is not wasted—it gives us a concrete visual reference and speeds up scoping compared to starting from rough notes.",
    ],
    blocks: [
      {
        type: "linkList",
        title: "Services and transparent scope",
        items: [
          { label: "Pricing: website packages and additional services", href: "/en/pricing/#packages" },
          { label: "Custom web applications and tailored engineering", href: "/en/services/custom-web-applications/" },
          { label: "SEO and speed optimization", href: "/en/services/seo-and-speed-optimization/" },
          { label: "Portfolio: production client projects", href: "/en/portfolio/" },
        ],
      },
    ],
  },
  {
    heading: "Pre-launch production checklist for any vibe-coded website",
    paragraphs: [
      "Before connecting your production domain, running paid campaigns, or inviting real customers into a vibe-coded build, run through this baseline checklist. Every item prevents a common failure mode in live traffic.",
    ],
    blocks: [
      {
        type: "checklist",
        items: [
          "Verify Row Level Security (RLS) is enabled on every database table, and test access both logged out and from a second user account.",
          "Scan frontend code and Git history for exposed API keys, moving sensitive calls to server routes or edge functions.",
          "Inspect key URLs in Google Search Console to confirm rendered HTML, unique titles/meta descriptions, canonical tags, and true HTTP 404 responses.",
          "Confirm navigation uses standard HTML anchor links (<a href>) rather than hidden JavaScript click handlers, alongside a clean sitemap.xml.",
          "Test narrow mobile screens (375 px), tablet widths, and keyboard navigation (Tab order, visible focus states, contrast, and meaningful image alt text).",
          "Exercise contact forms, sign-ups, and checkout flows with failure cases (empty fields, offline retries, double submits) and verify email and webhook delivery.",
          "Configure isolated production environment variables, update OAuth/CORS domains from preview URLs, and keep staging environments non-indexable (noindex).",
          "Add a baseline verification gate (production build, TypeScript, lint, and critical user-journey tests) before future deployments.",
        ],
      },
    ],
  },
  {
    heading: "Frequently asked questions about vibe coding, Lovable, and Bolt.new",
    paragraphs: [],
    blocks: [
      {
        type: "faq",
        items: [
          {
            question: "Is a website built with Lovable or Bolt.new good enough for a real business?",
            answer: "It can work as an early prototype or simple presentation once security, domain setup, rendered HTML, and the enquiry flow are verified. For a business website relying on Google and AI search visibility—or an app handling user accounts and payments—shipping an unreviewed prototype directly to production is rarely enough.",
          },
          {
            question: "Why do vibe-coded websites often struggle with Google SEO?",
            answer: "The problem is usually technical rather than an AI penalty: client-side rendering gaps, duplicated metadata, soft 404 routes, inconsistent heading levels, and pages built around generic visual blocks instead of clear answers to customer questions.",
          },
          {
            question: "Do built-in security scanners in AI builders make an app production-safe?",
            answer: "Built-in scanners help catch baseline issues such as missing RLS toggles or known vulnerable packages. They cannot reliably verify business-logic authorization—such as whether one authenticated user can read another customer's record or whether payment webhooks validate state securely on the server.",
          },
          {
            question: "Can I export code from Lovable or Bolt.new and hand it to a developer?",
            answer: "Yes—both platforms support GitHub synchronization or export. A developer can review the repository and advise whether hardening the existing codebase or using the prototype as a clear spec for a clean Next.js build is more cost-effective.",
          },
          {
            question: "How much does it cost to audit an AI prototype or take it to production?",
            answer: `Cost depends on repository quality and whether you need a business website or a full database-backed application. At NMark Designs, technical SEO audits start ${formatAdditionalStartingPrice("seo", "en").toLowerCase()}, website redesigns ${formatAdditionalStartingPrice("redesign", "en").toLowerCase()}, and clean Business Website builds start from ${formatWebsiteStartingPrice("business-website", "en")}. Custom web apps and repository hardening are quoted after reviewing the codebase.`,
          },
        ],
      },
    ],
  },
];

export const vibeCodingProduction2026 = {
  image: "/blog/vibe-coding-produkcija-2026-cover.webp",
  heroBackground: {
    image: "/blog/hero/vibe-coding-produkcija-2026-bg.webp",
    width: 1920,
    height: 820,
    position: "70% center",
  },
  width: 1024,
  height: 576,
  alt: {
    sr: "Ilustracija prelaza iz brzog vikend AI prototipa na laptopu sa čekiranim beleškama ka napuklom produkcijskom prozoru sa upozorenjima za bagove, API, bezbednost, brzinu i bazu.",
    en: "Illustration contrasting a quick weekend AI prototype on a laptop with checked sticky notes against a cracked production browser window surrounded by bug, API, security, performance, and database warning icons.",
  },
  caption: {
    sr: "Brz AI prototip je prvi korak; bezbednost, renderovanje za SEO i stabilan deploy čine razliku između demo verzije i produkcijskog sajta.",
    en: "A fast AI prototype is the first step; security, crawlable rendering, and reliable deployment separate a demo from a production website.",
  },
  topic: { sr: "Vibe coding i produkcija", en: "Vibe coding & production" },
  answer: {
    sr: "Vibe coding (Lovable, Bolt.new, v0) ubrzava izradu klikabilnog prototipa za vikend, ali „radi u preview-u“ nije isto što i produkcijski sajt. Najčešći problemi u praksi su nedovoljno proverena bezbednost baze i autorizacije (RLS i logika pristupa), slabiji JavaScript SEO i soft 404 rute, rast troškova kroz petlje ispravljanja promptovima i nedovršena produkcijska infrastruktura posle GitHub eksporta.",
    en: "Vibe coding tools (Lovable, Bolt.new, v0) make it fast to build a clickable prototype over a weekend, but working in preview is not the same as being production-ready. The most common failures in live traffic are incomplete database security and authorization logic (RLS and access rules), JavaScript SEO and soft 404 gaps, escalating costs from prompt-debugging loops, and unfinished production infrastructure after GitHub export.",
  },
  sections: { sr: sectionsSr, en: sectionsEn },
  sources: [
    { label: "Google Search Central — Understand the JavaScript SEO basics", href: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" },
    { label: "Google Search Central — Creating helpful, reliable, people-first content", href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
    { label: "Supabase — Postgres Row Level Security (RLS)", href: "https://supabase.com/docs/guides/database/postgres/row-level-security" },
    { label: "OWASP — API Security Top 10 Project", href: "https://owasp.org/www-project-api-security/" },
    { label: "Lovable Documentation", href: "https://docs.lovable.dev/" },
    { label: "Bolt.new Help Center", href: "https://support.bolt.new/" },
    { label: "Next.js Documentation", href: "https://nextjs.org/docs" },
  ],
  cta: {
    sr: {
      title: "Imate prototip iz Lovable-a, Bolt-a ili v0 koji želite da pustite u produkciju?",
      description: "Pošaljite link prototipa ili GitHub repozitorijum i opišite šta sajt treba da radi. Pregledaćemo kod, bezbednost i SEO osnovu, pa predložiti da li je isplativija dorada ili čista izrada u Next.js-u.",
      label: "Zatražite procenu projekta",
      secondaryLabel: "Pogledajte obim i cene",
      secondaryHref: "/sr/cenovnik/#custom-development",
    },
    en: {
      title: "Have a Lovable, Bolt.new, or v0 prototype you want to ship to production?",
      description: "Share your preview link or GitHub repository and what the site needs to achieve. We will review the code, security, and SEO setup and advise whether hardening or a clean Next.js build makes more sense.",
      label: "Request a project review",
      secondaryLabel: "View scope and pricing",
      secondaryHref: "/en/pricing/#custom-development",
    },
  },
} satisfies Editorial;
