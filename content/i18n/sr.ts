import type { Dictionary } from "./types";
import { getCarePlanStartingPrice, getWebsiteStartingPrice, getAdditionalStartingPrice, formatWebsiteStartingPrice } from "@/content/pricing";

const landingStartingPrice = getWebsiteStartingPrice("landing-page");

const hostingStartingPrice = getCarePlanStartingPrice("hosting");
const basicCareStartingPrice = getCarePlanStartingPrice("basic-care");
const businessCareStartingPrice = getCarePlanStartingPrice("business-care");

const redesignStartingPrice = getAdditionalStartingPrice("redesign","sr");
const seoStartingPrice = getAdditionalStartingPrice("seo","sr");
const performanceStartingPrice = getAdditionalStartingPrice("performance","sr");
const aiStartingPrice = getAdditionalStartingPrice("ai-chatbot","sr");

const sr = {
  navigation: {
    privacy: "Politika privatnosti",
    terms: "Uslovi korišćenja",
    home: "Početna", portfolio: "Portfolio", services: "Usluge",
    blog: "Blog", about: "O meni", contact: "Kontakt", pricing: "Cenovnik",
  },
  accessibility: {
    skipLink: "Pređi na sadržaj",
    homeLink: "NMark Designs - početna",
    mainNavigation: "Glavna navigacija",
    mobileNavigation: "Glavna navigacija za mobilne uređaje",
    footerNavigation: "Navigacija u podnožju",
    menu: "Glavni meni",
    backToTop: "Nazad na vrh",
    languageNavigation: "Jezik sajta",
    languageLabels: { sr: "Srpski", en: "English - engleski" },
  },
  actions: {
    quote: "Zatražite ponudu",
    contact: "Kontaktirajte me",
    allProjects: "Svi projekti",
    viewProject: "Pogledajte projekat",
  },
  footer: {
    label: "NMarkDesigns podnožje",
    socialLabel: "NMarkDesigns na društvenim mrežama",
    portfolioLabel: "Portfolio / Projekti",
    description: "Profesionalna izrada web sajtova za male biznise, frilensere i lokalne brendove. Fokus na modernom dizajnu, brzini i osnovnoj SEO optimizaciji kako bi vaš sajt zaista radio za vas.",
    quickLinks: "Brzi linkovi",
    contact: "Kontakt",
    copyright: "Sva prava zadržana",
  },
  portfolio: {
    metadata: {
      title: "Portfolio - odabrani web projekti",
      description: "Istražite web sajtove iz NMark Designs portfolija: prikaze projekata, podatke o klijentima i korišćenim alatima, uz linkove ka njihovim sajtovima.",
    },
    intro: {
      eyebrow: "Odabrani projekti",
      title: "Portfolio",
      description: "Web sajtovi za različite delatnosti i različite potrebe. Svaki projekat odražava moj pristup dizajnu i individualne potrebe klijenta.",
    },
    allProjects: "Svi projekti",
    defaultCategory: "Web sajt",
    contentNeeded: {
      category: "Kategoriju treba naknadno uneti.",
      description: "Opis projekta treba naknadno uneti.",
      screenshot: "Screenshot projekta treba naknadno uneti.",
      website: "URL sajta treba naknadno uneti.",
    },
    contactTitle: "Razgovarajmo o vašem sajtu",
    visitWebsite: "Posetite web sajt",
    viewCaseStudy: "Pogledajte projekat",
    visitLiveWebsite: "Posetite sajt uživo",
    caseStudyBadge: "Detalji projekta",
    opensNewTab: "otvara se u novom prozoru",
    historicalProject: "Arhivski / realizovan projekat",
    liveProject: "Aktivan sajt",
  },
  blog: {
    metadata: {
      title: "Blog - saveti za web sajtove lokalnih biznisa",
      description: "Korisni članci o tome kako lokalni biznisi mogu da unaprede web sajt, mobilno iskustvo, SEO osnovu i broj upita bez nerealnih obećanja.",
    },
    intro: {
      eyebrow: "Blog",
      title: "Praktični saveti za web sajt koji donosi više upita",
      description: "Članci su namenjeni malim i lokalnim biznisima koji žele jasniji sajt, bolji mobilni prikaz i više poruka, poziva ili rezervacija.",
    },
    readArticle: "Pročitaj članak",
    readTime: "min čitanja",
    publishedOn: "Objavljeno",
    empty: "Novi članci uskoro.",
    cta: {
      eyebrow: "Besplatna procena sajta",
      title: "Pošaljite sajt i dobićete 3 konkretna predloga",
      description: "Ako želite brz i jasan sledeći korak, pošaljite URL sajta i javićemo šta prvo ima najveći uticaj na upite.",
      label: "Zatražite besplatnu procenu sajta",
    },
  },
  services: {
    metadata: {
      title: "Usluge izrade web sajtova, web dizajna i razvoja",
      description: "Usluge izrade sajtova, redizajna, e-commerce web prodavnica, WordPress i custom razvoja, SEO osnove i održavanja za firme u Beogradu, Srbiji i inostranstvu.",
    },
    intro: {
      eyebrow: "Usluge",
      title: "Izrada web sajtova, namenski razvoj i tehnička podrška",
      description: "Od brzih prezentacionih sajtova i WooCommerce prodavnica, do namenskih softverskih aplikacija i dugoročnog održavanja. Transparentne cene, moderan kod i direktna komunikacija sa developerom.",
      primaryAction: "Zatražite ponudu",
      secondaryAction: "Pogledajte cenovnik",
    },
    overview: {
      eyebrow: "Šta radim",
      title: "Usluge organizovane oko stvarnih potreba projekta",
      description: "Svaki projekat počinje pitanjem šta sajt treba da postigne, a zatim se oko toga oblikuju struktura, dizajn, razvoj i podrška.",
      items: [
        {
          id: "websites",
          title: "Izrada web sajtova",
          description: "Landing page, poslovni i napredni prezentacioni sajtovi prilagođeni vašim ciljevima, brzi na mobilnim uređajima i optimizovani za konverziju.",
        },
        {
          id: "commerce",
          title: "Web prodavnice (E-commerce)",
          description: "WooCommerce prodavnice sa organizovanim katalozima artikala, sigurnom korpom i prilagođenim procesom naručivanja.",
        },
        {
          id: "development",
          title: "Custom web aplikacije",
          description: "Namenska softverska rešenja u React i Next.js tehnologijama: korisnički portali, interni alati, kontrolni paneli i API integracije.",
        },
        {
          id: "design",
          title: "Web dizajn i redizajn",
          description: "Vizuelno i strukturno osveženje postojećih sajtova kojima je potreban savremeniji izgled, bolji mobilni prikaz i veća jasnoća ponude.",
        },
        {
          id: "optimization",
          title: "SEO osnova, brzina i AI integracije",
          description: "Tehnički SEO audit, optimizacija Core Web Vitals metrika, čista semantika i implementacija obučenih AI asistenata za poslovanje.",
        },
        {
          id: "maintenance",
          title: "Hosting i tehničko održavanje",
          description: "Managed hosting i mesečni Basic Care i Business Care planovi za ažuriranja, osnovne bezbednosne provere i proveru rezervnih kopija gde je podržana, u dogovorenom obimu.",
        },
      ],
    },
    details: {
      eyebrow: "Detaljnije",
      title: "Šta svaka usluga znači u praksi",
      description: "Bez nepotrebnog žargona: najvažnije je da znate šta dobijate, kada vam je potrebno i kako pomaže vašem poslu.",
      includeLabel: "Može da uključuje",
      caseStudyLabel: "Pogledajte projekat",
      pricingLinkPrefix: "Početna cena",
      items: [
        {
          id: "website-build",
          title: "Izrada web sajtova",
          description: "Kreiram moderne prezentacione, poslovne i napredne sajtove koji jasno predstavljaju vaše usluge, radove ili organizaciju na pregledan i profesionalan način.",
          when: "Ovo je pravi izbor kada pokrećete novi posao, lansirate brend ili postojeći sajt više ne predstavlja dobro vaš nivo poslovanja.",
          includes: [
            "Landing Page, Poslovni sajt ili Napredni sajt",
            "responzivan dizajn za telefon, tablet i računar",
            "tehnički stabilnu i brzu implementaciju bez generičkih tema",
            "jasne kontakt forme i optimizovane pozive na akciju",
          ],
          startingPrice: "Od 300 €",
          pricingAnchor: "packages",
        },
        {
          id: "ecommerce",
          title: "Web prodavnice (E-commerce)",
          description: "Razvijam pouzdane WooCommerce prodavnice prilagođene kupcima, sa preglednim katalogom artikala, logičnim kategorijama i sigurnim procesom naručivanja.",
          when: "Idealan izbor za trgovce i brendove koji žele direktnu online prodaju svojih proizvoda uz stabilnu platformu i potpunu kontrolu nad podacima.",
          includes: [
            "instalaciju i namensko podešavanje WooCommerce platforme",
            "responzivan prikaz prilagođen jednostavnoj kupovini",
            "podešenu korpu, kategorije i dogovoreni način plaćanja",
            "osnovne tehničke e-commerce SEO temelje i testiranje kupovine",
          ],
          startingPrice: "Od 1.200 €",
          pricingAnchor: "packages",
        },
        {
          id: "development-options",
          title: "Custom web aplikacije",
          description: "Kada gotove platforme i WordPress šabloni ne odgovaraju specifičnostima vašeg poslovanja. Razvijam namenska softverska rešenja od nule u Next.js i TypeScript tehnologijama.",
          when: "Neophodno kada su vam potrebni interni poslovni alati, korisnički portali sa autentifikacijom, sistemi rezervacija ili kompleksne API razmene.",
          includes: [
            "custom Next.js i React frontend rešenja visokih performansi",
            "korisničke kontrolne panele (dashboards) i portale",
            "API integracije i automatizaciju poslovnih tokova",
            "čist, modularan kod lak za dugoročno održavanje i skaliranje",
          ],
          startingPrice: "Po ponudi",
          pricingAnchor: "custom-development",
        },
        {
          id: "design-ux",
          title: "Web dizajn i redizajn",
          description: "Dizajn ne posmatram kao dekoraciju, već kao strateški način da posetilac brzo razume ponudu, prepozna brend i napravi sledeći korak. Radim novi dizajn ili temeljan redizajn postojećeg sajta.",
          when: "Posebno je važno kada imate dobar proizvod ili uslugu, ali stranica deluje zastarelo, konfuzno ili vizuelno neusklađeno.",
          includes: [
            "redizajn postojećeg sajta i modernizaciju izgleda",
            "vizuelni identitet i dosledan stil brenda",
            "jasnu vizuelnu hijerarhiju i raspored sekcija bez zagušenja",
            "prilagođavanje korisničkog iskustva na mobilnim ekranima",
          ],
          startingPrice: `Od ${redesignStartingPrice} €`,
          pricingAnchor: "additional-services",
        },
        {
          id: "seo-performance",
          title: "SEO, optimizacija brzine i AI",
          description: "Postavljamo čvrstu tehničku osnovu za pretraživače i korisnike: semantički HTML, Core Web Vitals performanse, brisanje suvišnog koda i praktične AI asistente.",
          when: "Potrebno je kada želite stabilnu vidljivost na pretraživačima, munjevito učitavanje sajta ili obučenog AI asistenta za posetioce.",
          includes: [
            "tehnički SEO audit i analizu indeksabilnosti",
            "optimizaciju brzine i Core Web Vitals metrike",
            "semantičke meta tagove, Open Graph i JSON-LD šeme",
            "integraciju prilagođenog AI chatbota sa poznavanjem poslovanja",
          ],
          startingPrice: `Od ${performanceStartingPrice} €`,
          pricingAnchor: "additional-services",
        },
        {
          id: "maintenance-support",
          title: "Hosting i tehničko održavanje",
          description: "Hosting i tehničko održavanje ugovaraju se zasebno. Basic Care obuhvata osnovnu tehničku brigu, a Business Care dodaje manje izmene sadržaja i prioritetnu obradu zahteva.",
          when: "Korisno je ako želite pouzdanog partnera koji brine o zdravlju i stabilnosti vašeg sajta bez vezivanja krutim dugoročnim ugovorima.",
          includes: [
            "Managed hosting sa SSL sertifikatom i osnovnim nadzorom",
            "redovna ažuriranja CMS-a i provere ranjivosti",
            "proveru rezervnih kopija gde je podržana postojećim okruženjem",
            "manje izmene sadržaja, provere performansi i prioritetnu obradu zahteva kroz Business Care",
          ],
          startingPrice: `Od ${basicCareStartingPrice} € / mes.`,
          pricingAnchor: "maintenance",
        },
      ],
    },
    audience: {
      eyebrow: "Za koga je",
      title: "Za biznise kojima treba jasan i pouzdan online nastup",
      description: "Najčešće radim sa klijentima kojima sajt treba da objasni uslugu, predstavi rad, olakša kontakt ili podrži prodaju.",
      items: [
        "mali biznisi i lokalni brendovi",
        "preduzetnici i frilenseri",
        "organizacije i škole",
        "uslužne delatnosti",
        "brendovi kojima treba redizajn ili modernizacija",
      ],
    },
    process: {
      eyebrow: "Transparentan proces",
      title: "Kako izgleda proces saradnje",
      description: "Rad direktno sa developerom garantuje jasnu komunikaciju u svakoj fazi, predvidiv napredak bez posrednika i bez neprijatnih iznenađenja.",
      items: [
        {
          id: "inquiry",
          title: "Inicijalni upit",
          description: "Pošaljite mi osnovne informacije o vašem poslu, ciljevima sajta i okvirnim očekivanjima putem kontakt forme.",
        },
        {
          id: "scope",
          title: "Definisanje zahteva i obima",
          description: "Zajedno prolazimo kroz strukturu, stranice, funkcionalnosti i tehnički izbor koji ima smisla za vaš projekat.",
        },
        {
          id: "proposal",
          title: "Predlog rešenja i ponuda",
          description: "Dobijate detaljnu specifikaciju i transparentnu ponudu sa cenom i očekivanim rokovima izrade.",
        },
        {
          id: "deposit",
          title: "50% avansna uplata",
          description: "Nakon dogovora i uplate početnog avansa od 50%, započinjemo rad na dizajnu i tehničkom razvoju.",
        },
        {
          id: "build",
          title: "Dizajn i tehnička izrada",
          description: "Kreiram prilagođen dizajn, razvijam čist i brz kod, optimizujem prikaz za sve ekrane i testiram funkcije.",
        },
        {
          id: "handover",
          title: "Pregled, preostalih 50% i predaja",
          description: "Nakon vašeg završnog pregleda i uplate preostalih 50%, sajt puštamo u rad i preuzimate potpunu kontrolu nad projektom.",
        },
      ],
    },
    principles: {
      eyebrow: "Standard rada",
      title: "Šta razmatram tokom svakog projekta",
      description: "Ovo nisu dekorativne stavke, već praktični kriterijumi koji utiču na to koliko je sajt koristan, brz i održiv.",
      items: [
        {
          id: "responsive",
          title: "Responsive dizajn",
          description: "Sajt mora biti čitljiv i upotrebljiv na telefonu, tabletu, laptopu i većim ekranima.",
        },
        {
          id: "structure",
          title: "Jasna struktura",
          description: "Navigacija, naslovi, sekcije i interne veze treba da pomognu korisnicima i pretraživačima.",
        },
        {
          id: "performance",
          title: "Performanse",
          description: "Slike, kod i layout planiraju se tako da stranice ostanu brze i stabilne.",
        },
        {
          id: "maintainability",
          title: "Održavanje",
          description: "Sajt treba da može da se dopunjava i unapređuje bez nepotrebnog tehničkog haosa.",
        },
      ],
    },
    proof: {
      eyebrow: "Portfolio",
      title: "Pogledajte kako to izgleda u praksi",
      description: "Izabrani projekti pokazuju različite tipove sajtova, od poslovnih prezentacija do specifičnih uslužnih i prodajnih stranica.",
    },
    pricing: {
      eyebrow: "Transparentne cene",
      title: "Pregled paketa i okvirnih investicija",
      description: "Sve cene su javne i formirane prema stvarnom obimu rada. Pogledajte početne okvire ili detaljan cenovnik sa svim specifikacijama.",
      label: "Pogledajte kompletan cenovnik",
      tiers: [
        {
          id: "packages",
          title: "Paketi izrade web sajtova",
          price: `Od ${getWebsiteStartingPrice("landing-page")} €`,
          description: "Landing Page (300 €), Poslovni sajt (550 €), Napredni sajt (900 €) ili Web prodavnica (1.200 €).",
          anchor: "packages",
          actionLabel: "Pogledajte pakete",
        },
        {
          id: "custom-development",
          title: "Custom web aplikacije",
          price: "Po ponudi",
          description: "Namenska Next.js softverska rešenja, korisnički portali, kontrolne table i interni poslovni alati.",
          anchor: "custom-development",
          actionLabel: "Saznajte više",
        },
        {
          id: "additional-services",
          title: "Pojedinačne usluge",
          price: `Od ${performanceStartingPrice} €`,
          description: `Redizajn (${redesignStartingPrice} €), SEO audit (${seoStartingPrice} €), Ubrzanje (${performanceStartingPrice} €) i integracija AI chatbota (${aiStartingPrice} €).`,
          anchor: "additional-services",
          actionLabel: "Detalji usluga",
        },
        {
          id: "maintenance",
          title: "Hosting i održavanje",
          price: `Od ${basicCareStartingPrice} € / mes.`,
          description: `Managed hosting (od ${hostingStartingPrice} €/god), Basic Care (od ${basicCareStartingPrice} €/mes) i Business Care (od ${businessCareStartingPrice} €/mes) planovi podrške.`,
          anchor: "maintenance",
          actionLabel: "Planovi održavanja",
        },
      ],
    },
    cta: {
      eyebrow: "Sledeći korak",
      title: "Imate projekat na umu?",
      description: "Kratko mi opišite šta vam je potrebno i možemo da razgovaramo o najboljem pristupu za vaš sajt.",
      label: "Zatražite ponudu",
    },
  },
  about: {
    metadata: {
      title: "O meni — Nikola Marković, web dizajner i developer",
      description: "Upoznajte Nikolu Markovića, kreatora NMark Designs studija iz Beograda. Izrada modernih web sajtova, prilagođen dizajn i tehnička podrška za preduzetnike.",
    },
    intro: {
      eyebrow: "NMark Designs / Nikola Marković",
      title: "Web sajt koji izgleda ozbiljno, a nastaje kroz jasan i normalan proces",
      description: "NMark Designs je ime pod kojim radim web dizajn, izradu i održavanje sajtova za male biznise, usluge i projekte kojima treba uredno, brzo i jasno online prisustvo.",
      imageAlt: "NMark Designs vizuelni identitet prikazan na fasadnom mockupu.",
      imageCaption: "Vizuelni pravac: čisto, moderno i dovoljno upečatljivo da ostane prepoznatljivo.",
    },
    profile: {
      eyebrow: "Pristup radu",
      title: "Bez velikih agencijskih priča. Fokus je na sajtu koji stvarno ima smisla za vaš posao",
      paragraphs: [
        "Ja sam Nikola Marković, frontend developer i dizajner koji kroz NMark Designs vodi projekte od prve ideje do gotovog, stabilnog sajta. Radim sa preduzetnicima, malim biznisima i organizacijama kojima je potrebno profesionalno i prepoznatljivo prisustvo na internetu.",
        "Prednost direktnog rada sa developerom je u potpunoj jasnoći: nema posrednika, komplikovane agencijske birokratije niti prenošenja poruka kroz više nivoa. Svaku odluku o arhitekturi, dizajnu i tehničkom rešenju donosimo direktno, sa fokusom na stvarne ciljeve vašeg posla.",
        "U praksi to znači promišljen korisnički doživljaj, čistu tipografiju i responzivan raspored, spojene sa brzom tehničkom osnovom — bilo da je optimalan izbor prilagođeni Next.js, WordPress sa namenskom temom ili WooCommerce prodavnica. Svaki sajt gradim sa naglaskom na čistom kodu, semantičkoj SEO strukturi i lakoći dugoročnog održavanja.",
        "NMark Designs zato nije zamišljen kao masovna agencija za gotove šablone, već kao pouzdan partner za izradu digitalnih rešenja po meri koja traju i donose stvarne rezultate.",
      ],
      imageAlt: "Nikola Marković, osnivač studija NMark Designs, ispred natpisa NMARK — Making your digital mark.",
      caption: "NMark Designs kao vizuelni potpis rada, ne kao velika agencijska priča.",
    },
    approach: {
      title: "Kako izgleda saradnja",
      description: "Dobar sajt ne počinje efektima, nego razumevanjem: kome se obraća, šta treba da objasni i koji sledeći korak posetilac treba da napravi.",
      principles: [
        "Inicijalni upit i potrebe: sagledavamo ciljeve projekta, publiku i ključne zahteve.",
        "Definisanje obima i strukture: usklađujemo sadržaj, funkcionalnosti i tehničku platformu.",
        "Predlog rešenja i plan rada: transparentan pregled faza bez skrivenih uslova.",
        "Dizajn i tehnička izrada: prilagođen vizuelni identitet, čist frontend kod i visoke performanse.",
        "Pregled, lansiranje i podrška: testiranje na svim uređajima, stabilna objava i dogovorena podrška.",
      ],
      contactTitle: "Ako želite sajt koji deluje ozbiljno, a ne kao gotov template, možemo da pričamo.",
    },
  },
  contact: {
    metadata: {
      title: "Kontakt — Zatražite ponudu za izradu sajta",
      description: "Kontaktirajte NMark Designs za izradu novog sajta, redizajn ili tehničko održavanje. Dostupan za saradnju u Beogradu, širom Srbije i online.",
    },
    intro: {
      eyebrow: "Započnimo priču",
      primaryAction: "Pošaljite upit",
      title: "Kontaktirajte me",
      description: "Imate pitanja o uslugama koje nudim, želite da razgovaramo o saradnji ili vam je potrebna podrška oko održavanja sajta? Tu sam da pomognem.",
    },
    details: {
      title: "Tu sam za vas",
      description: "Dostupan za saradnju sa klijentima u Beogradu, širom Srbije i online sa partnerima iz inostranstva. Pozovite me ili pošaljite poruku za besplatnu konsultaciju.",
      email: "Email",
      phone: "Telefon",
      whatsapp: "Pišite na WhatsApp",
    },
    form: {
      title: "Zanima vas saradnja?",
      labels: { name: "Ime", email: "Email", phone: "Telefon", message: "Poruka" },
      optional: "opciono",
      required: "Obavezna polja su označena zvezdicom (*).",
      submit: "Pošaljite poruku",
      pending: "Obrada poruke…",
      unavailableNotice: "Slanje putem formulara trenutno nije dostupno. Kontaktirajte me direktno putem emaila, telefona ili WhatsApp-a.",
      reassurance: "Pregledam svaki upit i javljam se sa predlogom sledećih koraka ili okvirnom procenom za vaš projekat.",
      validation: {
        required: "Popunite ovo polje.",
        tooLong: "Unos prelazi dozvoljenu dužinu. Skratite tekst.",
        invalidValue: "Unesite ispravnu tekstualnu vrednost.",
        invalidEmail: "Unesite ispravnu email adresu.",
        invalidPhone: "Unesite ispravan broj telefona ili ostavite polje prazno.",
        spamDetected: "Slanje nije uspelo. Pokušajte ponovo.",
        rateLimited: "Previše zahteva. Sačekajte nekoliko minuta pre ponovnog slanja.",
        turnstileFailed: "Bezbednosna provera nije uspela. Osvežite stranicu i pokušajte ponovo.",
      },
      status: {
        invalid: "Proverite označena polja. Poruka nije poslata.",
        unavailable: "Poruka nije poslata. Slanje putem formulara još nije dostupno. Pišite mi direktno ili me pozovite.",
        error: "Poruku nije moguće poslati. Pokušajte ponovo ili me kontaktirajte direktno.",
        success: "Vaša poruka je prihvaćena za slanje.",
      },
    },
  },
  pricing: {
    metadata: {
      title: `Izrada sajta — cenovnik i paketi od ${landingStartingPrice} € | NMark Designs`,
      description: "Aktuelni NMark Designs paketi: landing stranica od 300 €, poslovni sajt od 550 €, napredni sajt od 900 € i web prodavnica od 1.200 €. Pogledajte obim i troškove.",
    },
    intro: {
      eyebrow: "Cenovnik digitalnih usluga",
      title: "Cenovnik izrade sajtova i web usluga",
      description: "Pogledajte početne cene NMark Designs paketa i šta svaki obuhvata. Konačna ponuda zavisi od funkcija, sadržaja i obima projekta; hosting, održavanje i licence dogovaraju se zasebno.",
      primaryAction: "Zatražite ponudu",
      secondaryAction: "Pogledajte pakete",
    },
    websiteDevelopment: {
      resourcesLabel: "Cene, obim i izbor sajta",
      serviceAction: "Izrada sajta — obim usluge i primeri",
      guideAction: "Kako planirati budžet za sajt",
      eyebrow: "Izrada web sajtova",
      title: "Paketi izrade web sajtova",
      description: "Početne cene za kompletna web rešenja. Konačni budžet zavisi od specifičnih funkcionalnosti, pripremljenosti materijala i tehničkog obima projekta.",
      startingFromLabel: "Početna cena",
      ctaLabel: "Zatražite ponudu",
      includesLabel: "Šta je uključeno u osnovni obim:",
      scopeNotesLabel: "Važna napomena:",
      packages: {
        "landing-page": {
          name: "Landing Page",
          price: `Od ${getWebsiteStartingPrice("landing-page")} €`,
          description: "Profesionalna jednostranična prezentacija za promociju određene usluge, proizvoda, marketinške kampanje ili konkretne ponude.",
          features: [
            "Jedna profesionalno dizajnirana stranica",
            "Responzivan raspored prilagođen mobilnim uređajima",
            "Jasna hijerarhija sadržaja i prodajna struktura",
            "Kontakt forma ili poziv na akciju (CTA)",
            "Osnovna on-page SEO konfiguracija",
            "Osnovna tehnička optimizacija i pristupačnost",
            "Podešavanje i lansiranje na dogovorenom hostingu",
          ],
          scopeNote: "Pisanje sadržaja, dodatne stranice i kompleksne integracije ugovaraju se zasebno.",
        },
        "business-website": {
          name: "Poslovni sajt",
          price: `Od ${getWebsiteStartingPrice("business-website")} €`,
          description: "Profesionalan višestranični sajt za preduzetnike, male biznise, samostalne profesionalce i lokalne brendove.",
          features: [
            "Do 5 standardnih sadržajnih stranica",
            "Prilagođen responzivan dizajn bez generičkih tema",
            "Integrisana kontakt forma za upite",
            "Osnovna SEO struktura i meta podaci",
            "Tehnička optimizacija brzine učitavanja",
            "Podešavanje i puštanje sajta u rad",
            "Sadržaj i materijale dostavlja klijent",
          ],
          scopeNote: "CMS sistem, blog, višejezičnost i napredne integracije nisu uključeni u početnu cenu.",
        },
        "advanced-website": {
          name: "Napredni sajt",
          price: `Od ${getWebsiteStartingPrice("advanced-website")} €`,
          description: "Zahtevniji sajt sa namenskim komponentama, upravljanjem sadržajem (CMS) ili specifičnim interaktivnim funkcionalnostima.",
          features: [
            "Napredniji vizuelni i funkcionalni zahtevi",
            "Upravljanje sadržajem (WordPress ili Next.js po dogovoru)",
            "Modularne komponente prilagođene brendu",
            "Dodatni interaktivni elementi i dinamika",
            "Proširena SEO arhitektura i struktura stranica",
            "Viši nivo tehničke optimizacije performansi",
          ],
          scopeNote: "Konačan obim i izbor tehnologije utvrđuju se na osnovu detaljne projektne specifikacije.",
        },
        ecommerce: {
          name: "Web prodavnica",
          price: `Od ${new Intl.NumberFormat("sr-RS").format(getWebsiteStartingPrice("ecommerce"))} €`,
          description: "Online prodavnica za brendove kojima je potreban profesionalan katalog proizvoda i stabilan proces naručivanja.",
          features: [
            "Instalacija i podešavanje prodavnice (WooCommerce)",
            "Responzivna prodajna platforma prilagođena kupcima",
            "Osnovno podešavanje kataloga i kategorija",
            "Prilagođeni šabloni za proizvode i kategorije",
            "Podešena korpa i proces naručivanja",
            "Jedan dogovoreni standardni način plaćanja ili naručivanja",
            "Osnovni tehnički e-commerce SEO temelji",
            "Testiranje procesa kupovine i puštanje u rad",
          ],
          scopeNote: "Masovni uvoz artikala, ERP/POS sinhronizacija, kompleksni payment gateway sistemi i licence plaćenih dodataka ugovaraju se zasebno.",
        },
      },
    },
    customDevelopment: {
      eyebrow: "Namenski softverski razvoj",
      title: "Custom web aplikacije",
      price: "Po ponudi",
      description: "Kada gotove platforme i šabloni ne odgovaraju specifičnostima vašeg poslovanja. Razvijam namenska softverska rešenja od nule, skrojena prema vašim procesima, korisnicima i poslovnim ciljevima.",
      priceNotice: "Investicija se formira isključivo na osnovu tehničke specifikacije, arhitekture i zahteva projekta.",
      capabilitiesTitle: "Tehnologije i mogućnosti:",
      capabilities: [
        "React & Next.js",
        "TypeScript",
        "Korisnički kontrolni paneli (Dashboards)",
        "Interni poslovni alati",
        "Korisnički portali",
        "Sistemi za rezervacije i zakazivanje",
        "API integracije i razmena podataka",
        "Autentifikacija i upravljanje ulogama",
        "Automatizacija poslovnih tokova",
        "Integracije eksternih servisa",
      ],
      cta: "Razgovarajmo o projektu",
    },
    additionalServices: {
      eyebrow: "Pojedinačne usluge",
      title: "Optimizacija, redizajn i namenska poboljšanja",
      description: "Fokusirane usluge za unapređenje postojećih sajtova kojima je potrebno osveženje, ubrzanje, bolja vidljivost na pretraživačima ili praktičan AI asistent.",
      startingFromLabel: "Početna cena",
      ctaLabel: "Pošaljite upit",
      services: {
        redesign: {
          name: "Redizajn web sajta",
          price: `Od ${redesignStartingPrice} €`,
          description: "Modernizacija izgleda postojećeg sajta, poboljšanje responzivnosti za telefone, jasnija tipografija i privlačniji korisnički doživljaj. Odnosi se na vizuelno osveženje i reorganizaciju strukture; kompletna migracija baze ili platforme ugovara se zasebno.",
        },
        seo: {
          name: "SEO audit i osnovna optimizacija",
          price: `Od ${seoStartingPrice} €`,
          description: "Tehnički pregled sajta, analiza meta podataka, strukture naslova i indeksabilnosti na pretraživačima, uz izveštaj sa prioritetnim preporukama i implementaciju dogovorenih osnovnih izmena. Bez nerealnih garancija pozicija.",
        },
        performance: {
          name: "Optimizacija brzine sajta",
          price: `Od ${performanceStartingPrice} €`,
          description: "Analiza performansi, kompresija slika, detektovanje sporih skripti i resursa, uz preporuke za keširanje i merenje pre i posle optimizacije. Bez veštačkog jurcanja za teoretskim ocenama testova.",
        },
        "ai-chatbot": {
          name: "Integracija AI chatbota",
          price: `Od ${aiStartingPrice} €`,
          description: "Implementacija prilagođenog AI asistenta na sajt sa poznavanjem vašeg poslovanja, FAQ odgovorima i usmeravanjem posetilaca na kontakt formu. Mesečni troškovi korišćenja modela (API) i eksternih servisa plaćaju se zasebno.",
        },
      },
    },
    maintenance: {
      eyebrow: "Kontinuirana podrška",
      title: "Hosting i tehničko održavanje sajta",
      guideAction: "Izračunajte godišnji trošak održavanja sajta",
      description: "Hosting obezbeđuje server i osnovnu dostupnost sajta. Tehničko održavanje obuhvata ažuriranja, bezbednosne provere i proveru rezervnih kopija gde je podržana. Obim rada i odziv zavise od odabranog plana i dogovora.",
      notice: "Usluge održavanja su opcione i ugovaraju se po želji klijenta. Domen i licencni troškovi registruju se zasebno.",
      ctaLabel: "Odaberite plan",
      plans: {
        hosting: {
          name: "Managed hosting",
          target: "Za podržane, lagane prezentacione sajtove",
          price: `Od ${hostingStartingPrice} € / god.`,
          features: [
            "Optimizovana infrastruktura za podržane sajtove",
            "Podešavanje i konfiguracija servera",
            "Besplatan SSL sertifikat (HTTPS)",
            "Tehnička dostupnost i osnovni nadzor",
          ],
          scopeNote: "Podobnost zavisi od resursa, saobraćaja i tehnologije. Domen se kupuje i obnavlja zasebno.",
        },
        "basic-care": {
          name: "Basic Care održavanje",
          target: "Za stabilne poslovne sajtove",
          price: `Od ${basicCareStartingPrice} € / mes.`,
          features: [
            "Redovna ažuriranja CMS-a i dodataka gde je primenjivo",
            "Redovna provera zdravlja i dostupnosti sajta",
            "Osnovne bezbednosne provere",
            "Provera rezervnih kopija gde je podržana postojećim okruženjem",
            "Otklanjanje manjih tehničkih smetnji u dogovorenom obimu",
          ],
          scopeNote: "Ne uključuje 24/7 dežurstvo niti neograničene sate podrške.",
        },
        "business-care": {
          name: "Business Care održavanje",
          target: "Za aktivne sajtove i brži odziv",
          price: `Od ${businessCareStartingPrice} € / mes.`,
          features: [
            "Sve aktivnosti iz Basic Care plana",
            "Manje izmene i dopune sadržaja (tekstovi, slike)",
            "Periodična provera brzine i performansi",
            "Prioritetno rešavanje zahteva u odnosu na osnovni plan",
            "Mesečni pregled tehničkog stanja",
          ],
          scopeNote: "Veći redizajni i razvoj novih funkcionalnosti ugovaraju se kao poseban projekat.",
        },
        "custom-support": {
          name: "Custom Support podrška",
          target: "Za WooCommerce, Next.js i zahtevnije sisteme",
          price: "Po ponudi",
          features: [
            "WooCommerce prodavnice sa aktivnim porudžbinama",
            "Namenske Next.js i TypeScript web aplikacije",
            "Sistemi sa eksternim API integracijama",
            "AI asistenti i složeniji tokovi podataka",
            "Dogovoreni nivo odziva i opseg tehničke podrške",
          ],
          scopeNote: "Obim i model saradnje definišu se prema specifikaciji i potrebama klijenta.",
        },
      },
    },
    process: {
      eyebrow: "Transparentan proces",
      title: "Kako izgleda proces saradnje",
      description: "Rad direktno sa developerom znači jasnu komunikaciju u svakoj fazi, bez posrednika i bez neprijatnih iznenađenja.",
      steps: [
        {
          id: "inquiry",
          title: "Inicijalni upit",
          description: "Pošaljite mi osnovne informacije o vašem poslu, ciljevima sajta i okvirnim očekivanjima putem kontakt forme.",
        },
        {
          id: "scope",
          title: "Definisanje zahteva i obima",
          description: "Zajedno prolazimo kroz strukturu, stranice, funkcionalnosti i tehnički izbor koji ima smisla za vaš projekat.",
        },
        {
          id: "proposal",
          title: "Predlog rešenja i ponuda",
          description: "Dobijate detaljnu specifikaciju i transparentnu ponudu sa cenom i očekivanim rokovima izrade.",
        },
        {
          id: "deposit",
          title: "50% avansna uplata",
          description: "Nakon dogovora i uplate početnog avansa od 50%, započinjem rad na dizajnu i tehničkom razvoju.",
        },
        {
          id: "build",
          title: "Dizajn i tehnička izrada",
          description: "Kreiram prilagođen dizajn, razvijam čist i brz frontend kod, prilagođavam prikaz za sve ekrane i testiram funkcije.",
        },
        {
          id: "handover",
          title: "Pregled, preostalih 50% i predaja",
          description: "Nakon vašeg završnog pregleda i uplate preostalih 50%, sajt puštamo u rad i preuzimate potpunu kontrolu nad projektom.",
        },
      ],
    },
    notes: {
      title: "Važne napomene o obimu i cenama",
      items: [
        "Sve navedene cene su početne i odnose se na definisan baseline obim projekta. Konačna ponuda se formira na osnovu vaših specifičnih zahteva.",
        "Rokovi izrade teku od trenutka kada klijent dostavi sav neophodan materijal, tekstove, fotografije i potvrđenu strukturu.",
        "Troškovi domena i licence plaćenih alata nisu uključeni u cenu izrade i ugovaraju se prema izabranim rešenjima.",
        "Managed hosting i planovi održavanja su opcioni servisi koji se ugovaraju zasebno.",
        "Plaćanje se vrši u dve jednake faze: 50% avansa pre početka radova, a preostalih 50% nakon odobrenja rada i pre same predaje sajta.",
      ],
    },
    guideBanner: {
      eyebrow: "Vodič kroz cene 2026",
      title: "Želite detaljniji uvid u troškove izrade sajta u Srbiji?",
      description: "Pročitajte moj vodič sa analizom tržišnih raspona cena za landing stranice, poslovne sajtove, web prodavnice i prateće troškove domena i hostinga.",
      label: "Pročitajte vodič za 2026.",
    },
    faq: {
      eyebrow: "Centar za pomoć",
      title: "Česta pitanja o cenama i uslugama",
      description: "Odgovori na najčešća pitanja o početnim cenama, rokovima, uslovima plaćanja, održavanju i tehničkim opcijama.",
      items: [
        {
          id: "fixed-prices",
          question: "Da li su navedene cene fiksne?",
          paragraphs: [
            "Prikazane cene su transparentne početne cene ('od X €') za definisani osnovni obim svakog paketa. Svaki projekat je jedinstven — ukoliko su vaši zahtevi jednostavniji ili specifičniji, pripremam tačnu ponudu na osnovu dogovorenog opsega rada pre početka saradnje.",
          ],
        },
        {
          id: "whats-included",
          question: "Šta je uključeno u cenu izrade sajta?",
          paragraphs: [
            "U osnovni obim uključeni su profesionalan vizuelni dizajn prilagođen vašem brendu, responzivna tehnička izrada za sve uređaje, osnovna SEO postavka, tehnička optimizacija performansi, kontakt forma i puštanje u rad na dogovorenom hostingu. Tekstove i fotografije dostavlja klijent.",
          ],
        },
        {
          id: "timeline",
          question: "Koliko traje izrada sajta?",
          paragraphs: [
            "Vreme izrade zavisi od složenosti rešenja i brzine povratnih informacija. Jednostavnija landing stranica obično je gotova u roku od 7 do 14 dana, standardni poslovni sajt za 2 do 4 nedelje, dok kompleksniji sajtovi i web prodavnice traju duže. Rokovi počinju da teku tek kada klijent dostavi neophodne materijale.",
          ],
        },
        {
          id: "payment-terms",
          question: "Kako funkcioniše plaćanje?",
          paragraphs: [
            "Plaćanje se vrši transparentno u dve jednake faze: 50% avansa pre početka radova na dizajnu i razvoju, a preostalih 50% po završetku izrade, nakon vašeg pregleda i odobrenja, a pre konačne predaje sajta. Za redovno tehničko održavanje, naknada se plaća periodično (mesečno ili godišnje) po dogovoru.",
          ],
        },
        {
          id: "domain-and-hosting",
          question: "Da li su domen i hosting uključeni u cenu?",
          paragraphs: [
            `Domen i hosting nisu automatski uključeni u cenu razvoja sajta jer zavise od potreba projekta. Pomažem vam pri izboru i registraciji, a možete se odlučiti za NMark Designs Managed hosting (od ${hostingStartingPrice} € godišnje za lagane sajtove) ili zakupiti hosting samostalno kod eksternog provajdera.`,
          ],
        },
        {
          id: "self-update",
          question: "Mogu li samostalno da menjam sadržaj na sajtu?",
          paragraphs: [
            "Da, ukoliko se u okviru projekta dogovori CMS (sistem za upravljanje sadržajem), kao što je WordPress ili namenski administrativni panel. Za jednostavnije statičke sajtove izmene može vršiti developer kroz plan održavanja ili po potrebi.",
          ],
        },
        {
          id: "redesign-service",
          question: "Možete li da redizajnirate moj postojeći sajt?",
          paragraphs: [
            `Da. Usluga redizajna počinje od ${redesignStartingPrice} € i obuhvata vizuelnu modernizaciju, prilagođavanje za mobilne uređaje i poboljšanje korisničkog iskustva. Ukoliko postojeći sajt zahteva potpunu promenu tehnologije ili prenos velike baze podataka, to se definiše kao nov projekat.`,
          ],
        },
        {
          id: "maintenance-options",
          question: "Da li nudite redovno tehničko održavanje?",
          paragraphs: [
            `Da. Basic Care (od ${basicCareStartingPrice} € mesečno) uključuje ažuriranja gde je primenjivo, osnovne bezbednosne provere i proveru rezervnih kopija gde je podržana. Business Care (od ${businessCareStartingPrice} € mesečno) dodaje manje izmene sadržaja, provere performansi i prioritetnu obradu zahteva. Custom Support je za zahtevnije aplikacije i WooCommerce prodavnice. Obim rada i odziv se dogovaraju; planovi ne uključuju 24/7 dežurstvo.`,
          ],
        },
        {
          id: "ai-integration",
          question: "Možete li da integrišete AI asistenta na sajt?",
          paragraphs: [
            `Da. Nudim integraciju praktičnog AI chatbota (od ${aiStartingPrice} €) obučenog na podacima vašeg poslovanja koji odgovara na najčešća pitanja posetilaca i vodi ih ka kontaktu. Napominjem da su mesečni troškovi korišćenja AI modela i infrastrukture odvojeni.`,
          ],
        },
        {
          id: "custom-app-cost",
          question: "Koliko košta izrada custom web aplikacije?",
          paragraphs: [
            "Custom web aplikacije (korisnički portali, kontrolni paneli, rezervacioni sistemi) nemaju fiksnu početnu cenu jer zavise od broja korisničkih uloga, baze podataka, API integracija i složenosti poslovne logike. Nakon razgovora i specifikacije pripremam detaljnu ponudu po meri.",
          ],
        },
        {
          id: "extra-features",
          question: "Šta se dešava ako tokom rada zatražim dodatne funkcije?",
          paragraphs: [
            "Svaka promena ili proširenje koje izlazi iz prvobitno dogovorene specifikacije otvoreno se komunicira. Pre implementacije dobićete procenu uticaja na rokove i cenu, bez iznenadnih troškova.",
          ],
        },
        {
          id: "international-clients",
          question: "Da li radite sa klijentima van Srbije?",
          paragraphs: [
            "Da. Radim sa klijentima iz dijaspore i inostranstva. Komunikacija se odvija online (putem emaila, WhatsApp-a ili video poziva), a isporuka i saradnja funkcionišu jednako efikasno.",
          ],
        },
      ],
    },
    cta: {
      eyebrow: "Sledeći korak",
      title: "Imate projekat na umu",
      description: "Pošaljite mi osnovne informacije o projektu i pripremiću ponudu na osnovu vaših potreba.",
      label: "Zatražite ponudu",
    },
  },
  caseStudy: {
    eyebrow: "Web projekat",
    client: "Klijent",
    location: "Lokacija",
    category: "Delatnost",
    services: "Usluge",
    technologies: "Tehnologije i alati",
    challenge: "Izazov",
    approach: "Pristup",
    solution: "Rešenje",
    technicalHighlights: "Tehnički naglasci",
    results: "Rezultati i isporučeno",
    gallery: "Prikazi projekta",
    relatedProjects: "Slični projekti",
    navigation: "Navigacija kroz projekte",
    nextProject: "Sledeći projekat",
    contactTitle: "Želite slično rešenje za svoj biznis?",
    contactDescription: "Bilo da vam je potrebna e-commerce prodavnica, Next.js web aplikacija ili redizajn postojećeg sajta, možemo analizirati vaše ciljeve i predložiti konkretan plan.",
    contactAction: "Zatražite besplatnu procenu",
  },
  home: {
    metadata: {
      title: "Izrada web sajtova i web dizajn — Beograd i Srbija",
      description: "Profesionalna izrada modernih, brzih i SEO optimizovanih web sajtova u Beogradu i Srbiji. Prilagođen dizajn, WordPress i custom rešenja koja donose upite.",
    },
    hero: {
      eyebrow: "WEB DIZAJN · RAZVOJ SAJTOVA · SEO",
      title: "Izrada modernih web sajtova",
      subtitle: "Sajt koji izgleda dobro i radi još bolje",
      description: "Od prve ideje do poslednjeg detalja — dizajniram i razvijam web sajtove koji izgledaju odlično, rade brzo i imaju jasnu poslovnu svrhu.",
      primaryAction: "Zatražite besplatnu ponudu",
      secondaryAction: "Pogledajte portfolio",
      imageAlt: "Vizuelna montaža NMark Designs web projekta na telefonu, tabletu i štampanim maketama.",
    },
    projects: {
      eyebrow: "Odabrani projekti",
      title: "Projekti koji oblikuju moj pristup dizajnu i razvoju",
      description: "Stvarni web sajtovi za različite delatnosti, izabrani zbog načina na koji spajaju jasnu strukturu, vizuelni identitet i tehničku osnovu.",
    },
    services: {
      eyebrow: "Usluge web dizajna i razvoja",
      title: "Moderni sajtovi\nPromišljen pristup",
      description: "Od vizuelnog identiteta i dizajna do Next.js i WordPress razvoja, SEO osnove i dugoročnog održavanja.",
      imageAlt: "Web sajt Mađioničar Bojan prikazan na laptopu, uz šolju kafe na radnom stolu.",
      detailsAction: "Pogledajte sve usluge",
      items: [
        {
          id: "design",
          title: "Moderni web dizajn",
          description: "Svaki detalj dizajniran je da odražava ono što vaš brend predstavlja i da privuče pažnju vaše ciljne publike.",
        },
        {
          id: "seo",
          title: "SEO optimizacija",
          description: "Strategijskom SEO optimizacijom poboljšavam prisutnost vašeg brenda u rezultatima pretraživača i povezujem vas sa ciljanom publikom.",
        },
        {
          id: "responsive",
          title: "Prilagođeno svakom uređaju",
          description: "Moj dizajn prilagođava se svakom ekranu, bilo da je to telefon, tablet ili kompjuter. Želim da svako ima odlično iskustvo na vašem sajtu.",
        },
      ],
      maintenance: {
        id: "maintenance",
        title: "Održavanje i ažuriranje",
        description: "Web svet se neprestano menja, a ja držim korak sa tim promenama za vas. Redovno ažuriram vaš sajt, uz tehničku podršku i sigurnosne provere.",
      },
    },
    cta: {
      eyebrow: "Razgovarajmo o vašem sajtu",
      title: "Web sajt koji radi za vaš biznis",
      description: "Planirate novi sajt ili redizajn postojećeg? Javite mi se za besplatnu konsultaciju i okvirnu procenu za vaš projekat u Beogradu ili online.",
    },
    faq: {
      eyebrow: "Centar za pomoć",
      title: "Česta pitanja o izradi i saradnji",
      description: "Jasan pregled najvažnijih pitanja o cenama, tehnologijama, procesima i održavanju sajta.",
      items: [
        {
          id: "pricing",
          question: "Koliko košta izrada web sajta?",
          paragraphs: [`Cena zavisi od tipa projekta i potrebnih mogućnosti. Početne cene su ${formatWebsiteStartingPrice("landing-page", "sr")} za landing stranice, ${formatWebsiteStartingPrice("business-website", "sr")} za poslovne sajtove, ${formatWebsiteStartingPrice("advanced-website", "sr")} za napredne sajtove i ${formatWebsiteStartingPrice("ecommerce", "sr")} za web prodavnice. Za custom web aplikacije i specifične zahteve radim procenu na osnovu specifikacije.`],
        },
        {
          id: "services",
          question: "Koje usluge pruža NMark Designs studio?",
          paragraphs: ["NMark Designs nudi kompletna web rešenja: izradu prezentacionih i poslovnih sajtova, WordPress i WooCommerce e-commerce prodavnice, namenski Next.js frontend razvoj, migracije sa platformi poput Squarespace-a, brending i web dizajn, tehničku SEO optimizaciju, višejezičnu arhitekturu i dugoročno tehničko održavanje."],
        },
        {
          id: "wordpress-vs-custom",
          question: "Koja je razlika između WordPress-a i custom razvoja?",
          paragraphs: ["Izbor zavisi od vaših potreba, načina rada i budžeta. WordPress je praktično rešenje kada vam je potreban pristupačan CMS za samostalno uređivanje sadržaja, blog ili standardan katalog. Custom Next.js rešenja biram kada projekat zahteva namenski frontend, specifične interakcije, visoke zahteve za optimizacijom resursa ili arhitekturu bez zavisnosti od eksternih dodataka (pluginova)."],
        },
        {
          id: "timeline",
          question: "Koliko traje izrada web sajta?",
          paragraphs: ["Okvirni rokovi su 7 do 14 dana za landing stranice, 2 do 4 nedelje za standardne poslovne sajtove, dok zahtevniji projekti i internet prodavnice traju duže, zavisno od obima. Rokovi počinju od momenta kada klijent dostavi neophodan sadržaj i materijale."],
        },
        {
          id: "seo",
          question: "Da li je SEO optimizacija uključena u izradu sajta?",
          paragraphs: ["Da, svaki sajt obuhvata tehničku SEO osnovu neophodnu za indeksiranje i pretraživače: semantičku strukturu, prilagođeni metadata (title i description), canonical URL-ove, XML sitemap i optimizovane Core Web Vitals performanse."],
        },
        {
          id: "redesign",
          question: "Kada se isplati redizajn postojećeg sajta?",
          paragraphs: ["Redizajn se isplati kada trenutni sajt više ne donosi upite, sporo se otvara na mobilnim uređajima, vizuelno je prevaziđen ili ne odražava vašu trenutnu ponudu. Cilj je jasnija poruka i olakšan put posetioca do kontakta."],
        },
        {
          id: "process",
          question: "Kako izgleda proces saradnje?",
          paragraphs: ["Saradnja se odvija kroz pet jasnih faza: 1. Upoznavanje i analiza zahteva, 2. Definisanje obima i strukture, 3. Predlog rešenja i plan rada, 4. Dizajn i tehnički razvoj, 5. Testiranje na svim ekranima, lansiranje i dogovorena tehnička podrška."],
        },
        {
          id: "payment",
          question: "Kako se vrši plaćanje?",
          paragraphs: [],
          list: [
            "50% avansno pre početka rada na projektu.",
            "Preostalih 50% po završetku izrade, pre konačne predaje sajta klijentu.",
            "Održavanje sajta plaća se mesečno, kvartalno ili godišnje, po dogovoru.",
          ],
        },
        {
          id: "hosting",
          question: "Da li su troškovi domena i hostinga uključeni u cenu?",
          paragraphs: ["Ne, troškovi domena i hostinga plaćaju se odvojeno prema odabranom provajderu, a NMark Designs pomaže pri izboru i tehničkoj konfiguraciji."],
        },
        {
          id: "maintenance",
          question: "Šta obuhvata tehničko održavanje sajta?",
          paragraphs: ["Basic Care obuhvata ažuriranja gde je primenjivo, osnovne bezbednosne provere i proveru rezervnih kopija gde je podržana. Business Care dodaje manje izmene sadržaja, provere performansi i prioritetnu obradu zahteva. Obim rada i odziv se dogovaraju; planovi ne uključuju 24/7 dežurstvo."],
        },
      ],
    },
  },
} satisfies Dictionary;

export default sr;
