import type { BlogSection } from "@/content/blog";
import type { Editorial } from "@/content/blog-editorial";
import { formatMoney, getCarePlanMarketPrice } from "@/content/pricing";
import type { Locale } from "@/lib/i18n";

function costs(locale: Locale) {
  const hosting = getCarePlanMarketPrice("hosting", locale);
  const basic = getCarePlanMarketPrice("basic-care", locale);
  const business = getCarePlanMarketPrice("business-care", locale);
  const money = (amount: number) => formatMoney(amount, locale);

  return {
    hosting: money(hosting),
    basic: money(basic),
    business: money(business),
    basicYear: money(basic * 12),
    businessYear: money(business * 12),
    basicWithHosting: money(basic * 12 + hosting),
    businessWithHosting: money(business * 12 + hosting),
    difference: money((business - basic) * 12),
  };
}

const sr = costs("sr");
const en = costs("en");

const sectionsSr: readonly BlogSection[] = [
  {
    heading: "Šta plaćam ako već imam hosting?",
    paragraphs: [
      "Zamislite da vodite radionicu za izradu kuhinja. Otvorite sajt, pogledate galeriju i sve deluje u redu. Onda vas neko pozove i pita kada će dobiti ponudu. Mere je poslao kroz formular još u ponedeljak. U vašem sandučetu nema ničega.",
      "Hosting je u tom trenutku radio. Da biste otkrili gde je upit stao, neko mora da proveri obrazac, slanje poruke i prijem na pravoj adresi. Zato bih pre izbora paketa pitao ko će proveriti da li upit stiže do mene i šta će uraditi ako ne stigne.",
      "Hosting obezbeđuje prostor i resurse na serveru. Održavanje pokriva dogovorene provere, ažuriranja i popravke na samom sajtu. Ove usluge ugovarate odvojeno. Poslednja kolona u tabeli važi za jednostavne prezentacione sajtove koji ispunjavaju tehničke uslove za hosting kod NMark Designs.",
    ],
    blocks: [
      {
        type: "table",
        caption: `Početne cene NMark Designs za Srbiju uz nepromenjen plan i hosting od ${sr.hosting} godišnje. Domen, licence i dodatni rad obračunavaju se posebno.`,
        columns: ["Plan", "Mesečno", "12 meseci održavanja", "12 meseci sa hostingom"],
        rows: [
          ["Basic Care", `od ${sr.basic}`, `od ${sr.basicYear}`, `od ${sr.basicWithHosting}`],
          ["Business Care", `od ${sr.business}`, `od ${sr.businessYear}`, `od ${sr.businessWithHosting}`],
        ],
      },
    ],
  },
  {
    heading: "Kalkulator godišnjih troškova sajta",
    paragraphs: [
      "Pomnožite mesečnu cenu održavanja sa 12. Dodajte godišnji hosting, obnovu domena i zbir licenci i drugih pretplata koje dospevaju u tom periodu. Ako je neka stavka već u paketu, računajte je samo jednom.",
      `Uzmimo Basic Care kao primer. Ako ste hosting već platili za narednih 12 meseci, za održavanje izdvojite još najmanje ${sr.basicYear}. Ako i hosting dospeva na naplatu, za ove dve stavke planirajte najmanje ${sr.basicWithHosting}.`,
    ],
    blocks: [{ type: "maintenanceCalculator" }],
  },
  {
    heading: "Kada se isplati skuplji plan?",
    paragraphs: [
      `Na početnim cenama razlika između dva plana iznosi ${sr.difference} godišnje. Otvorite prepisku sa osobom koja održava vaš sajt i pogledajte šta ste joj tražili u prethodna tri meseca. Razvrstajte zahteve prema tome šta je trebalo uraditi.`,
    ],
    blocks: [
      {
        type: "subsections",
        items: [
          {
            heading: "„Posle ažuriranja ne mogu da otvorim galeriju.“",
            paragraphs: [
              "Ako sami menjate sadržaj i treba vam tehnička podrška, krenite od Basic Care plana. On uključuje redovna ažuriranja gde su primenjiva, osnovne bezbednosne provere, proveru rezervnih kopija gde je podržana i manje tehničke popravke u dogovorenom obimu. Zamena cele galerije novim sistemom bila bi poseban posao.",
            ],
          },
          {
            heading: "„Promenite cenovnik i dodajte fotografije nove kuhinje.“",
            paragraphs: [
              "Ako ovakve poruke šaljete redovno, razmotrite Business Care. Uz osnovno održavanje dobijate manje izmene teksta i fotografija, periodične provere performansi, mesečni pregled tehničkog stanja i prioritet u odnosu na Basic Care. Pošaljite primer tipične izmene i proverite koliko takvog rada ulazi u cenu.",
            ],
          },
          {
            heading: "„Kupac treba da unese mere i odmah dobije procenu.“",
            paragraphs: [
              "Kalkulator za kuhinje traži pravila obračuna, proveru unosa i testiranje. Tražite odvojenu procenu razvoja. Za aktivnu WooCommerce prodavnicu, namensku aplikaciju ili vezu sa poslovnim softverom, obim podrške procenjuje se pojedinačno kroz Custom Support.",
            ],
          },
        ],
      },
      {
        type: "linkList",
        title: "Proverite šta ulazi u cenu",
        items: [
          { label: "Cenovnik hostinga i planova održavanja", href: "/sr/cenovnik/#maintenance" },
          { label: "Kako izgleda saradnja na održavanju sajta", href: "/sr/usluge/odrzavanje-i-hosting/" },
        ],
      },
    ],
  },
  {
    heading: "Šta može da poskupi u drugoj godini?",
    paragraphs: [
      "Uzmite ponudu za izradu i potražite izraz „uključeno prve godine“. Pored svake takve stavke upišite datum sledeće naplate, cenu obnove i kome stiže račun. Ako za neku stavku nemate cenu, tražite je pre nego što zaključite budžet.",
      "Za .rs domen proverite ko je vaš ovlašćeni registar i da li obaveštenja o isteku stižu na adresu kojoj imate pristup. RNIDS upozorava da sa istekom registracije mogu da prestanu da rade i sajt i mejl na tom domenu.",
      "Zatim proverite licence za temu, dodatak za zakazivanje ili višejezični prikaz. Ako je licencu kupio izvođač, pitajte šta se dešava sa ažuriranjima ako promenite saradnika. Upišite i poslovni mejl ako ga plaćate posebno. Kod mesečne naplate po korisniku pomnožite cenu brojem sandučića i brojem meseci.",
    ],
    blocks: [
      {
        type: "linkList",
        title: "Ako tek planirate novi sajt",
        items: [
          { label: "Kako da odvojite budžet za izradu od kasnijih troškova", href: "/sr/blog/koliko-kosta-izrada-web-sajta-u-srbiji-2026/" },
        ],
      },
    ],
  },
  {
    heading: "Kako da proverite da li održavanje ima efekta?",
    paragraphs: [
      "Dogovorite jednu proveru koja prati način na koji zarađujete. Za radionicu sa početka teksta, pošaljite sa telefona probni upit sa prepoznatljivom oznakom. Zapišite vreme slanja, proverite prijem i odgovorite na poruku. Da li odgovor stiže osobi koja je popunila obrazac?",
      "Za WordPress tražite datum poslednje rezervne kopije i potvrdu da obuhvata i bazu i fajlove. Provera da kopija postoji i probno vraćanje sajta su dva različita posla. Pitajte kada je poslednji put neko uspešno vratio kopiju u odvojenom okruženju i da li se ta provera dodatno plaća.",
      "Kod WooCommerce prodavnice proverite ceo put od korpe do potvrde porudžbine. WooCommerce preporučuje testiranje na odvojenoj kopiji prodavnice uz probni režim plaćanja. Pre testa proverite i veze sa dostavom i magacinom kako probnu porudžbinu niko ne bi poslao.",
      "Za prodavnicu Anabela Bebi Oprema radio sam na katalogu sa više od 200 artikala i mobilnoj kupovini bez otvaranja naloga. Za takav sajt bih u plan provere uvrstio i jedan sasvim konkretan zadatak. Može li roditelj sa telefona da pronađe autosedište i završi porudžbinu kao gost?",
    ],
    blocks: [
      {
        type: "verdict",
        title: "Primer beleške posle provere formulara",
        statement: "„Upit je stigao u prodaju. Odgovor je otišao na adresu sajta umesto kupcu.“",
        note: "U ovom zamišljenom primeru sledeći korak je provera adrese za odgovor u obrascu i ponavljanje testa u oba smera.",
      },
      {
        type: "linkList",
        title: "Primer iz portfolija",
        items: [{ label: "Anabela Bebi Oprema – od pretrage kataloga do kupovine na telefonu", href: "/sr/portfolio/anabelabebioprema/" }],
      },
    ],
  },
  {
    heading: "Šta da pošaljete za ponudu?",
    paragraphs: [
      "Da biste dobili uporedive ponude, pošaljite isti kratak opis svima. Dovoljni su javna adresa sajta i primeri zadataka. Lozinke i podatke kupaca izostavite.",
    ],
    blocks: [
      {
        type: "checklist",
        items: [
          "Moj sajt je [URL]. Najvažnije je da posetilac može da [pošalje upit, rezerviše termin ili poruči].",
          "Hosting i domen trenutno plaćam preko [dobavljač]. Sledeća obnova je [datum].",
          "U poslednja tri meseca bile su mi potrebne sledeće izmene [primeri i učestalost].",
          "Ako prestane da radi [ključna funkcija], prvi odgovor mi je potreban u roku od [vreme].",
          "Molim vas da odvojite mesečnu cenu, godišnje obnove, početne popravke i rad koji se posebno naplaćuje.",
        ],
      },
    ],
  },
  {
    heading: "Česta pitanja o održavanju sajta",
    paragraphs: [],
    blocks: [
      {
        type: "faq",
        items: [
          {
            question: "Da li moram da plaćam održavanje svakog meseca?",
            answer: "Ne. Ako imate jednostavan sajt i nekoga ko prati obnove, radi ažuriranja i proverava kontakt, možete dogovoriti intervencije po potrebi. Unapred utvrdite kome se javljate ako sajt prestane da radi.",
          },
          {
            question: "Da li mogu da zadržim postojeći hosting?",
            answer: "Hosting i podrška se dogovaraju odvojeno. Pre izbora plana proverite da li postojeće okruženje podržava potrebna ažuriranja, rezervne kopije i pristupe. U kalkulator unesite iznos koji zaista plaćate svom provajderu.",
          },
          {
            question: "Da li godišnja računica znači da se obavezujem na 12 meseci?",
            answer: "Ne. NMark Designs planovi održavanja plaćaju se mesečno i mogu se otkazati bez penala. Period od 12 meseci služi za planiranje budžeta. Rokove za domen, hosting i licence proverite kod svakog dobavljača.",
          },
          {
            question: "Koliko košta održavanje WordPress sajta?",
            answer: `Za jednostavan poslovni WordPress sajt kome su dovoljne osnovne tehničke provere, Basic Care počinje od ${sr.basic} mesečno. Za redovne manje izmene sadržaja Business Care počinje od ${sr.business} mesečno. Aktivne WooCommerce prodavnice procenjujem zasebno.`,
          },
          {
            question: "Šta znači prioritetna podrška ako se sajt pokvari u subotu?",
            answer: "Business Care zahtevi imaju prednost u odnosu na Basic Care. Nijedan od ova dva plana ne uključuje dežurstvo 24/7. Ako vam je važan odziv vikendom, navedite kada i za koje probleme vam je potreban.",
          },
        ],
      },
    ],
  },
];

const sectionsEn: readonly BlogSection[] = [
  {
    heading: "I already pay for hosting. What else am I paying for?",
    paragraphs: [
      "Suppose you run a custom cabinet shop. You open your site, browse the gallery and everything looks fine. Then a homeowner calls to ask when the estimate will be ready. They sent the kitchen measurements through your form on Monday. Your inbox is empty.",
      "The hosting did its job. Someone still needs to trace the request from the form to the right inbox. Before choosing a plan, I’d ask who will check that a quote request actually reaches me and what they’ll do if it doesn’t.",
      "Hosting provides the server resources that keep your site online. Maintenance covers agreed checks, updates and fixes to the site itself. NMark Designs prices them separately. The last column applies to lightweight business websites that qualify for managed hosting.",
    ],
    blocks: [
      {
        type: "table",
        caption: `NMark Designs US starting rates for 12 months on the same plan. Hosting starts at ${en.hosting} a year. Domain renewal, licenses and extra work are excluded.`,
        columns: ["Plan", "Monthly fee", "12 months of care", "12 months with hosting"],
        rows: [
          ["Basic Care", `From ${en.basic}`, `From ${en.basicYear}`, `From ${en.basicWithHosting}`],
          ["Business Care", `From ${en.business}`, `From ${en.businessYear}`, `From ${en.businessWithHosting}`],
        ],
      },
    ],
  },
  {
    heading: "Annual website cost calculator",
    paragraphs: [
      "Multiply your monthly maintenance fee by 12. Add annual hosting, domain renewal and the total cost of licenses and subscriptions due over those 12 months. Count anything bundled into a plan only once.",
      `The example starts with Basic Care and separate hosting. If you’ve already paid for the next year of hosting and want to know what’s left to pay, budget from ${en.basicYear} for maintenance. If you’re planning a full year starting at renewal, the two items together start at ${en.basicWithHosting} before other expenses.`,
    ],
    blocks: [{ type: "maintenanceCalculator" }],
  },
  {
    heading: "When is the higher monthly fee worth it?",
    paragraphs: [
      `At the starting rates, the two plans are ${en.difference} apart over a year. Pull up the emails you sent your developer in the last three months. Which of these requests sounds most like yours?`,
    ],
    blocks: [
      {
        type: "subsections",
        items: [
          {
            heading: "“The gallery won’t open after the update.”",
            paragraphs: [
              "If you edit your own content and need technical help, start with Basic Care. It covers routine updates where applicable, basic security checks, backup verification where supported and minor technical fixes within the agreed scope. Replacing the entire gallery system would be a separate project.",
            ],
          },
          {
            heading: "“Can you update the price list and add photos of our latest kitchen?”",
            paragraphs: [
              "If you send requests like this regularly, consider Business Care. It adds small copy and photo edits, periodic performance checks, a monthly technical review and priority over Basic Care requests. Send a typical edit and ask how much of that work the monthly fee covers.",
            ],
          },
          {
            heading: "“Can homeowners enter measurements and get an instant estimate?”",
            paragraphs: [
              "An estimator needs pricing rules, input validation and testing. Ask for a separate development quote. An active WooCommerce store, custom application or integration with business software also needs an individual support estimate under Custom Support.",
            ],
          },
        ],
      },
      {
        type: "linkList",
        title: "Check the scope before choosing a plan",
        items: [
          { label: "Hosting and maintenance plan pricing", href: "/en/pricing/#maintenance" },
          { label: "How website maintenance and support work", href: "/en/services/website-maintenance/" },
        ],
      },
    ],
  },
  {
    heading: "Which costs can change in year two?",
    paragraphs: [
      "Search your original proposal for “first year included.” Next to each match, write down the renewal date, the renewal price and who gets the bill. Ask for any missing amounts before you settle on a budget.",
      "For a .com domain, check the renewal fee with your registrar. Make sure the reminders go to an inbox someone still monitors. A missed renewal can affect both your site and the email addresses that use your domain.",
      "Check the licenses for your theme, booking software and translation tools. If your developer bought a license, ask what happens to updates when you switch providers. Include business email if it’s billed separately. For a monthly fee per user, multiply the price by the number of mailboxes and the number of months.",
    ],
    blocks: [
      {
        type: "linkList",
        title: "Planning a new site?",
        items: [
          { label: "Separate the cost of building a website from recurring expenses", href: "/en/blog/koliko-kosta-izrada-web-sajta-u-srbiji-2026/" },
        ],
      },
    ],
  },
  {
    heading: "How can you tell whether maintenance is working?",
    paragraphs: [
      "Agree on one test that follows the way you earn money. For the cabinet shop, send a clearly labeled test request from a phone. Note the time, check the sales inbox and hit reply. Does the response reach the person who filled out the form?",
      "For WordPress, ask for the date of the latest backup and confirm it includes both the files and the database. Checking that a backup exists and restoring a working copy are separate tasks. Ask when someone last restored it in a separate environment and whether that test costs extra.",
      "For a WooCommerce store, follow an order from cart to confirmation. WooCommerce recommends using a staging copy of your store and a payment gateway in test mode. Check the shipping and warehouse integrations first so nobody fulfills the test order.",
      "For Anabela Bebi Oprema, I worked on a catalog of over 200 products and a mobile checkout that lets shoppers order without creating an account. Here’s one test I’d put on a maintenance checklist for a store like that. Can a parent find a car seat on their phone and check out as a guest?",
    ],
    blocks: [
      {
        type: "verdict",
        title: "Sample note from a contact form test",
        statement: "“The request reached sales. The reply went to the website’s own address instead of the customer.”",
        note: "In this hypothetical example, the next step is to check the form’s reply-to address and repeat the test in both directions.",
      },
      {
        type: "linkList",
        title: "From the portfolio",
        items: [{ label: "Anabela Bebi Oprema – from product search to mobile checkout", href: "/en/portfolio/anabelabebioprema/" }],
      },
    ],
  },
  {
    heading: "What should you send to get a quote?",
    paragraphs: [
      "Send each provider the same short brief so you can compare their answers. A public URL and examples of what you need are enough to start. Leave out passwords and customer details.",
    ],
    blocks: [
      {
        type: "checklist",
        items: [
          "My site is [URL]. The most important thing a visitor can do is [request a quote, book an appointment or place an order].",
          "I pay [provider] for hosting and my domain. The next renewal is due [date].",
          "Over the last three months I needed [examples of changes and how often].",
          "If [key feature] goes down, I need an initial response within [time].",
          "Please itemize the monthly fee, annual renewals, initial repairs and any work billed separately.",
        ],
      },
    ],
  },
  {
    heading: "Website maintenance FAQs",
    paragraphs: [],
    blocks: [
      {
        type: "faq",
        items: [
          {
            question: "Do I need a monthly website maintenance plan?",
            answer: "No. If your site is simple and someone handles renewals, updates and contact checks, you can arrange help as needed. Decide who to call if the site stops working before it happens.",
          },
          {
            question: "Can I keep my current host?",
            answer: "Hosting and support are separate decisions. First check whether your current setup supports the updates, backups and access you need. Use your actual hosting fee in the calculator.",
          },
          {
            question: "Does the annual estimate commit me to a year?",
            answer: "No. NMark Designs maintenance plans are billed monthly and can be canceled without a penalty. The calculator uses 12 months to help you budget. Check the terms for your domain, hosting and licenses with each provider.",
          },
          {
            question: "How much does WordPress maintenance cost?",
            answer: `For a simple WordPress business site that needs routine technical care, Basic Care starts at ${en.basic} a month. For regular small content edits, Business Care starts at ${en.business} a month. I quote active WooCommerce stores separately.`,
          },
          {
            question: "What does priority support mean if my site goes down on Saturday?",
            answer: "Business Care requests take priority over Basic Care requests. Neither plan includes staffed 24/7 support. If you need weekend coverage, specify the hours and issues you need covered.",
          },
        ],
      },
    ],
  },
];

export const websiteMaintenanceCost = {
  image: "/blog/website-maintenance-cost-cover-v2.webp",
  width: 1586,
  height: 992,
  heroBackground: {
    image: "/blog/hero/website-maintenance-cost-bg.webp",
    width: 1920,
    height: 820,
    position: "70% center",
  },
  alt: {
    sr: "Žena drži telefon sa otvorenim kalkulatorom pored računa za održavanje i laptopa sa sajtom radionice za kuhinje po meri.",
    en: "A woman holds a phone with a calculator open beside a maintenance invoice and a laptop displaying a custom kitchen website.",
  },
  caption: {
    sr: "Za godišnji budžet uzmite poslednji račun za održavanje i cene narednih obnova.",
    en: "Start with your latest maintenance bill and the prices due at renewal.",
  },
  topic: { sr: "Troškovi poslovnog sajta", en: "Small business website costs" },
  answer: {
    sr: `U Srbiji NMark Designs nudi održavanje sajta od ${sr.basic} mesečno za Basic Care i od ${sr.business} mesečno za Business Care. Hosting za podržane sajtove počinje od ${sr.hosting} godišnje. Sa tim hostingom godišnji trošak iznosi od ${sr.basicWithHosting} za Basic Care ili od ${sr.businessWithHosting} za Business Care. Domen, licence i rad van paketa plaćaju se posebno.`,
    en: `NMark Designs’ US website maintenance plans start at ${en.basic} a month for Basic Care and ${en.business} for Business Care. Hosting for eligible sites starts at ${en.hosting} a year. Including that hosting, annual costs start at ${en.basicWithHosting} for Basic Care or ${en.businessWithHosting} for Business Care. Domain renewal, licenses and work outside the plan cost extra.`,
  },
  sections: { sr: sectionsSr, en: sectionsEn },
  sources: [
    { label: "RNIDS — Domen ne zna za godišnji odmor", href: "https://www.rnids.rs/sr/novosti/domen-ne-zna-za-godisnji-odmor" },
    { label: "ICANN — Domain Name Renewals and Expiration", href: "https://www.icann.org/resources/pages/domain-name-renewal-expiration-faqs-2018-12-07-en" },
    { label: "WordPress — Backups", href: "https://developer.wordpress.org/advanced-administration/security/backup/" },
    { label: "WooCommerce — Testing orders", href: "https://woocommerce.com/document/managing-orders/testing-orders/" },
  ],
  cta: {
    sr: {
      title: "Koliko bi koštalo održavanje vašeg sajta?",
      description: "Pošaljite mi adresu sajta i poslednje dve izmene koje su vam bile potrebne. Napišite i šta mora da radi svakog dana da biste mogli da primate upite ili porudžbine.",
      label: "Zatražite ponudu za održavanje",
      secondaryLabel: "Uporedite planove",
      secondaryHref: "/sr/cenovnik/#maintenance",
    },
    en: {
      title: "What would it cost to maintain your site?",
      description: "Send me your URL and the last two changes you needed. Tell me what has to work every day for you to receive quote requests or orders.",
      label: "Request a maintenance quote",
      secondaryLabel: "Compare plans",
      secondaryHref: "/en/pricing/#maintenance",
    },
  },
} satisfies Editorial;
