import type { Locale } from "@/lib/i18n";
import type { RouteKey } from "@/lib/routes";
import type { ContactField, ContactFormState, ContactValidationError } from "@/lib/contact";
import type {
  AdditionalServiceId,
  CarePlanId,
  WebsitePackageId,
} from "@/content/pricing";

export interface FAQItem {
  id: string;
  question: string;
  paragraphs: readonly string[];
  list?: readonly string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface ServiceDetail extends ServiceItem {
  when: string;
  includes: readonly string[];
  startingPrice?: string;
  pricingAnchor?: string;
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
}

export interface SectionCopy {
  eyebrow: string;
  title: string;
  description: string;
}

export interface Dictionary {
  navigation: Record<RouteKey, string>;
  accessibility: {
    skipLink: string;
    homeLink: string;
    mainNavigation: string;
    mobileNavigation: string;
    footerNavigation: string;
    menu: string;
    backToTop: string;
    languageNavigation: string;
    languageLabels: Record<Locale, string>;
  };
  actions: {
    quote: string;
    contact: string;
    allProjects: string;
    viewProject: string;
  };
  footer: {
    label: string;
    socialLabel: string;
    portfolioLabel: string;
    description: string;
    quickLinks: string;
    contact: string;
    copyright: string;
  };
  portfolio: {
    metadata: { title: string; description: string };
    intro: SectionCopy;
    allProjects: string;
    defaultCategory: string;
    contentNeeded: {
      category: string;
      description: string;
      screenshot: string;
      website: string;
    };
    contactTitle: string;
    visitWebsite: string;
    viewCaseStudy: string;
    visitLiveWebsite: string;
    caseStudyBadge: string;
    opensNewTab: string;
    historicalProject: string;
    liveProject: string;
  };
  blog: {
    metadata: { title: string; description: string };
    intro: SectionCopy;
    readArticle: string;
    readTime: string;
    publishedOn: string;
    empty: string;
    cta: SectionCopy & { label: string };
  };
  services: {
    metadata: { title: string; description: string };
    intro: SectionCopy & {
      primaryAction?: string;
      secondaryAction?: string;
    };
    overview: SectionCopy & { items: readonly ServiceItem[] };
    details: SectionCopy & {
      includeLabel: string;
      caseStudyLabel?: string;
      pricingLinkPrefix?: string;
      items: readonly ServiceDetail[];
    };
    audience: SectionCopy & { items: readonly string[] };
    process: SectionCopy & { items: readonly ProcessStep[] };
    principles: SectionCopy & { items: readonly ServiceItem[] };
    proof: SectionCopy;
    pricing: SectionCopy & {
      label: string;
      tiers?: readonly {
        id: string;
        title: string;
        price: string;
        description: string;
        anchor: string;
        actionLabel: string;
      }[];
    };
    cta: SectionCopy & { label: string };
  };
  about: {
    metadata: { title: string; description: string };
    intro: SectionCopy & {
      imageAlt: string;
      imageCaption: string;
    };
    profile: {
      eyebrow: string;
      title: string;
      paragraphs: readonly string[];
      imageAlt: string;
      caption: string;
    };
    approach: {
      title: string;
      description: string;
      principles: readonly string[];
      contactTitle: string;
    };
  };
  contact: {
    metadata: { title: string; description: string };
    intro: SectionCopy & { primaryAction: string };
    details: {
      title: string;
      description: string;
      email: string;
      phone: string;
      whatsapp: string;
    };
    form: {
      title: string;
      labels: Record<ContactField, string>;
      optional: string;
      required: string;
      submit: string;
      pending: string;
      unavailableNotice: string;
      reassurance?: string;
      validation: Record<ContactValidationError, string>;
      status: Record<Exclude<ContactFormState["status"], "idle">, string>;
    };
  };
  pricing: {
    metadata: { title: string; description: string };
    intro: SectionCopy & {
      primaryAction: string;
      secondaryAction: string;
    };
    websiteDevelopment: SectionCopy & {
      resourcesLabel: string;
      serviceAction: string;
      guideAction: string;
      startingFromLabel: string;
      ctaLabel: string;
      includesLabel: string;
      scopeNotesLabel: string;
      servicesLinkLabel?: string;
      packages: Record<
        WebsitePackageId,
        {
          name: string;
          price: string;
          description: string;
          features: readonly string[];
          scopeNote: string;
        }
      >;
    };
    customDevelopment: {
      eyebrow: string;
      title: string;
      price: string;
      description: string;
      priceNotice: string;
      capabilitiesTitle: string;
      capabilities: readonly string[];
      cta: string;
      servicesLinkLabel?: string;
    };
    additionalServices: SectionCopy & {
      startingFromLabel: string;
      ctaLabel: string;
      servicesLinkLabel?: string;
      services: Record<
        AdditionalServiceId,
        {
          name: string;
          price: string;
          description: string;
        }
      >;
    };
    maintenance: SectionCopy & {
      notice: string;
      guideAction: string;
      ctaLabel: string;
      servicesLinkLabel?: string;
      plans: Record<
        CarePlanId,
        {
          name: string;
          target: string;
          price: string;
          features: readonly string[];
          scopeNote: string;
        }
      >;
    };
    process: SectionCopy & {
      steps: readonly ProcessStep[];
    };
    notes: {
      title: string;
      items: readonly string[];
    };
    guideBanner?: {
      eyebrow?: string;
      title: string;
      description: string;
      label: string;
    };
    faq: SectionCopy & { items: readonly FAQItem[] };
    cta: SectionCopy & { label: string };
  };
  caseStudy: {
    eyebrow: string;
    client: string;
    location: string;
    category: string;
    services: string;
    technologies: string;
    challenge: string;
    approach: string;
    solution: string;
    technicalHighlights: string;
    results: string;
    gallery: string;
    relatedProjects: string;
    navigation: string;
    nextProject: string;
    contactTitle?: string;
    contactDescription?: string;
    contactAction?: string;
  };
  home: {
    metadata: { title: string; description: string };
    hero: SectionCopy & {
      subtitle: string;
      primaryAction: string;
      secondaryAction: string;
      imageAlt: string;
    };
    projects: SectionCopy;
    services: SectionCopy & {
      imageAlt: string;
      detailsAction: string;
      items: readonly ServiceItem[];
      maintenance: ServiceItem;
    };
    cta: SectionCopy;
    faq: SectionCopy & { items: readonly FAQItem[] };
  };
}
