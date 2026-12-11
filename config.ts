/**
 * DOZER GENERAL CONTRACTING
 * Client demo configuration.
 * Replace business details and image paths when verified assets are available.
 */

export type IconName =
  | "home"
  | "wrench"
  | "cloud-lightning"
  | "building"
  | "droplets"
  | "shield"
  | "check"
  | "phone"
  | "star"
  | "clock"
  | "hammer"
  | "file-text"
  | "search"
  | "map-pin"
  | "mail"
  | "menu"
  | "x"
  | "chevron-down"
  | "arrow-right"
  | "arrow-up-right"
  | "plus"
  | "award"
  | "users"
  | "badge-check"
  | "dollar"
  | "calendar"
  | "camera"
  | "sparkles";

/* ---------- Explicit array types ---------- */

const stats: Array<{
  value: number;
  suffix: string;
  label: string;
  decimals: number;
}> = [];

const reviews: Array<{
  name: string;
  loc: string;
  text: string;
}> = [];

const social: Array<{
  label: string;
  href: string;
}> = [];

export const site = {
  /* ---------- Brand ---------- */
  businessName: "Dozer General Contracting",
  tagline: "Faith-Driven. Family-First. Built on Trust.",
  logoText: {
    first: "DOZER",
    second: "GENERAL",
    sub: "CONTRACTING",
  },

  /* ---------- Contact ---------- */
  phoneNumber: "(817) 600-0003",
  phoneHref: "tel:+18176000003",
  email: "",
  address: "DFW Metroplex & East Texas",
  city: "Dallas–Fort Worth",
  state: "TX",
  licenseNumber: "",
  hours: "Contact us to arrange an inspection",
  mapQuery: "Dallas-Fort Worth, Texas",

  /* ---------- Theme ---------- */
  theme: {
    primary: "#173B5B",
    accent: "#D97732",
    background: "#FFFFFF",
    soft: "#F2F5F7",
    dark: "#102A43",
  },

  /* ---------- SEO ---------- */
  seo: {
    title: "Dozer General Contracting | Roofing & Storm Restoration in DFW",
    description:
      "Faith-driven, family-first roofing, storm damage restoration, insurance claim re-inspections and general contracting across DFW and East Texas.",
    ogImage: "/images/hero.webp",
  },

  /* ---------- Navigation ---------- */
  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Our Work", href: "#projects" },
    { label: "Our Approach", href: "#process" },
    { label: "Service Areas", href: "#areas" },
    { label: "FAQ", href: "#faq" },
  ],

  headerCta: {
    label: "Free Inspection",
    href: "#quote",
  },

  topBar: "Serving DFW Metroplex & East Texas",

  /* ---------- Marquee ---------- */
  marquee: [
    "Faith-Driven. Family-First.",
    "Residential & Commercial Roofing",
    "Storm Damage Restoration",
    "General Contracting",
  ],

  /* ---------- Statement ---------- */
  statement: {
    eyebrow: "The Dozer Difference",
    text: "Faith-driven values, family-first service and a commitment to helping property owners move forward with confidence.",
    cta: {
      label: "Talk With Our Team",
      href: "#quote",
    },
  },

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "Faith-Driven • Family-First • DFW & East Texas",
    headline: "Protecting What Matters. Rebuilding With Purpose.",
    sub: "From roofing and storm restoration to general contracting, Dozer General Contracting helps homeowners and businesses take the next step with confidence.",
    image: "/images/hero.webp",
    points: [
      "Residential and industrial roofing solutions",
      "Hail and wind damage inspection support",
      "Roofing, restoration and general contracting",
    ],
    primaryCta: {
      label: "Request a Free Hail & Wind Damage Inspection",
      href: "#quote",
    },
    formTitle: "Request a Free Inspection",
    formNote:
      "Tell us about your property and project. Our team will follow up.",
  },

  serviceOptions: [
    "Residential & Commercial Roofing",
    "Hail & Wind Damage Restoration",
    "Insurance Claim Appeals & Re-Inspections",
    "General Contracting & Remodeling",
  ],

  /* ---------- Trust bar ---------- */
  trust: [
    {
      icon: "users" as IconName,
      title: "Faith & Family Owned",
      text: "Family-first values and service",
    },
    {
      icon: "building" as IconName,
      title: "Residential & Industrial",
      text: "Solutions for different property types",
    },
    {
      icon: "shield" as IconName,
      title: "Insurance Appeal Experts",
      text: "Support with documentation and re-inspections",
    },
    {
      icon: "clock" as IconName,
      title: "Fast Turnaround Crews",
      text: "Focused on keeping projects moving",
    },
  ],

  /* ---------- About ---------- */
  about: {
    eyebrow: "Who We Are",
    title: "Faith-driven values. Family-first service. Work that matters.",
    text: [
      "Dozer General Contracting is built around a simple belief: every property deserves thoughtful attention, honest communication and dependable work.",
      "Led by Robert Mendoza, the team serves property owners across the DFW Metroplex and East Texas with roofing, storm restoration and general contracting solutions.",
    ],
    points: [
      "Family-first approach",
      "Clear project communication",
      "Residential and commercial experience",
      "Roofing and general contracting solutions",
    ],
    image: "/images/crew.webp",
    badge: {
      value: "DFW",
      label: "& East Texas service area",
    },
    cta: {
      label: "Explore Our Services",
      href: "#services",
    },
  },

  /* ---------- Stats ---------- */
  stats,

  /* ---------- Services ---------- */
  servicesIntro: {
    eyebrow: "What We Do",
    title: "From the rooftop to the rest of your property.",
    sub: "Roofing, storm restoration and general contracting solutions for residential and commercial properties.",
  },

  services: [
    {
      icon: "home" as IconName,
      title: "Residential & Industrial Roofing",
      text: "Roofing solutions for homes, commercial buildings and industrial properties, with attention to the needs of each project.",
      image: "/images/svc-replacement.webp",
      points: [
        "Residential roofing",
        "Commercial roofing",
        "Industrial roofing",
      ],
    },
    {
      icon: "cloud-lightning" as IconName,
      title: "Hail & Wind Storm Restoration",
      text: "Inspection and restoration support after severe weather, helping property owners understand visible damage and next steps.",
      image: "/images/svc-storm.webp",
      points: [
        "Hail damage inspections",
        "Wind damage assessment",
        "Storm restoration coordination",
      ],
    },
    {
      icon: "shield" as IconName,
      title: "Insurance Claim Appeals & Re-Inspections",
      text: "Support with damage documentation, denied claim concerns and re-inspection coordination.",
      image: "/images/svc-repair.webp",
      points: [
        "Damage documentation",
        "Re-inspection coordination",
        "Claim-related project support",
      ],
    },
    {
      icon: "hammer" as IconName,
      title: "General Contracting & Remodeling",
      text: "Full exterior and interior contracting solutions to help improve, restore and transform your property.",
      image: "/images/svc-commercial.webp",
      points: [
        "Exterior improvements",
        "Interior remodeling",
        "General contracting",
      ],
    },
  ],

  /* ---------- Insurance ---------- */
  insurance: {
    eyebrow: "Storm & Insurance Support",
    title: "A denied claim doesn't have to be the end of the conversation.",
    text: "When storm damage concerns are not fully addressed, proper documentation and a closer look can help property owners understand their options.",
    image: "/images/svc-storm.webp",
    steps: [
      {
        title: "Start with an inspection",
        text: "Review visible hail or wind damage and document relevant findings.",
      },
      {
        title: "Review the claim concerns",
        text: "Discuss the reported damage and identify areas that may need another look.",
      },
      {
        title: "Coordinate next steps",
        text: "Help organize documentation and re-inspection discussions where appropriate.",
      },
    ],
    cta: {
      label: "Request an Inspection",
      href: "#quote",
    },
  },

  /* ---------- Process ---------- */
  processIntro: {
    eyebrow: "How We Work",
    title:
      "A straightforward approach from first conversation to project completion.",
  },

  process: [
    {
      icon: "phone" as IconName,
      title: "Tell Us About Your Project",
      text: "Call or send a request with details about your property and what you need.",
    },
    {
      icon: "search" as IconName,
      title: "Review the Property",
      text: "Discuss the project scope and arrange an inspection when appropriate.",
    },
    {
      icon: "file-text" as IconName,
      title: "Understand the Next Steps",
      text: "Review the findings, project requirements and available options.",
    },
    {
      icon: "hammer" as IconName,
      title: "Move Forward With the Work",
      text: "Coordinate the agreed scope of roofing, restoration or contracting work.",
    },
  ],

  /* ---------- Projects ---------- */
  projectsIntro: {
    eyebrow: "Project Gallery",
    title: "See the difference thoughtful work can make.",
    sub: "Explore roofing and restoration examples.",
  },

  projects: [
    {
      title: "Roof Replacement",
      location: "Residential Roofing",
      category: "Roofing",
      before: "/images/p1-before.webp",
      after: "/images/p1-after.webp",
    },
    {
      title: "Storm Damage Restoration",
      location: "Storm Restoration",
      category: "Restoration",
      before: "/images/p2-before.webp",
      after: "/images/p2-after.webp",
    },
    {
      title: "Metal Roofing",
      location: "Roofing Solutions",
      category: "Roofing",
      before: "/images/p3-before.webp",
      after: "/images/p3-after.webp",
    },
  ],

  /* ---------- Warranty ---------- */
  warranty: {
    eyebrow: "Our Commitment",
    title: "A clear process. A team that takes your project seriously.",
    text: "Every project deserves clear expectations, thoughtful coordination and communication throughout the work.",
    points: [
      "Project scope discussions",
      "Clear communication",
      "Attention to property details",
    ],
    image: "/images/p1-after.webp",
  },

  /* ---------- Financing ---------- */
  financing: {
    eyebrow: "Project Planning",
    big: "Let's",
    bigLabel: "Talk About Your Project",
    title: "Let's find the right next step for your property.",
    points: [
      "Discuss your project requirements",
      "Understand the work involved",
      "Plan the next steps with our team",
    ],
    cta: {
      label: "Discuss Your Project",
      href: "#quote",
    },
    note: "Contact the team for project details and available arrangements.",
  },

  /* ---------- Team ---------- */
  team: {
    eyebrow: "Leadership",
    title: "The people behind Dozer General Contracting.",
    members: [
      {
        name: "Robert Mendoza",
        role: "Owner",
        image: "/images/team-1.webp",
      },
    ],
  },

  /* ---------- Reviews ---------- */
  rating: "",
  reviewCount: "",

  reviewsIntro: {
    eyebrow: "Our Approach",
    title: "Built around values that matter.",
  },

  reviews,

  /* ---------- Quote wizard ---------- */
  quote: {
    eyebrow: "Get Started",
    title: "Request your free hail & wind damage inspection.",
    sub: "Tell us a little about your property and project. Our team will follow up to discuss the next steps.",
    bullets: [
      "Residential and commercial properties",
      "Hail and wind damage concerns",
      "Roofing and general contracting projects",
    ],
    bgImage: "/images/p1-after.webp",
    services: [
      "Residential & Commercial Roofing",
      "Hail & Wind Storm Damage",
      "Insurance Claim Appeals & Re-Inspections",
      "General Contracting & Remodeling",
    ],
    materials: [
      { label: "Residential Roofing", low: 0, high: 0 },
      { label: "Commercial Roofing", low: 0, high: 0 },
      { label: "Storm Restoration", low: 0, high: 0 },
      { label: "General Contracting", low: 0, high: 0 },
    ],
    sqft: {
      min: 800,
      max: 6000,
      step: 100,
      default: 2400,
    },
    disclaimer:
      "This is a project inquiry, not an instant price quote. Project scope and pricing are discussed after reviewing your requirements.",
  },

  /* ---------- Service areas ---------- */
  areasIntro: {
    eyebrow: "Where We Work",
    title: "Serving DFW and communities across East Texas.",
    sub: "Dozer General Contracting serves property owners throughout the Dallas–Fort Worth Metroplex and East Texas.",
    note: "Not sure if your property is within our service area? Give us a call.",
  },

  serviceAreas: [
    "Dallas",
    "Fort Worth",
    "Arlington",
    "Mount Pleasant",
    "DFW Metroplex",
    "East Texas",
  ],

  /* ---------- FAQ ---------- */
  faqsIntro: {
    eyebrow: "Questions",
    title: "Frequently asked questions.",
  },

  faqs: [
    {
      q: "What areas do you serve?",
      a: "Dozer General Contracting serves the DFW Metroplex and East Texas, including Dallas, Fort Worth, Arlington and Mount Pleasant.",
    },
    {
      q: "What types of roofing do you handle?",
      a: "The company provides residential, commercial and industrial roofing solutions.",
    },
    {
      q: "Can you inspect hail or wind damage?",
      a: "Yes. You can request an inspection to discuss possible hail or wind damage to your property.",
    },
    {
      q: "Can you help if my insurance claim was denied?",
      a: "The team can discuss damage documentation and re-inspection support. Coverage decisions remain with your insurance provider.",
    },
    {
      q: "Do you handle projects beyond roofing?",
      a: "Yes. Dozer General Contracting also offers full exterior and interior general contracting and remodeling.",
    },
    {
      q: "How can I request an inspection?",
      a: "Call (817) 600-0003 or submit the request form on this page.",
    },
  ],

  /* ---------- Final CTA ---------- */
  cta: {
    title: "Your property deserves the right team.",
    text: "Let's talk about your roofing, storm restoration or general contracting project.",
    primary: {
      label: "Request a Free Inspection",
      href: "#quote",
    },
  },

  /* ---------- Footer ---------- */
  footer: {
    year: 2026,
    about:
      "Faith-driven, family-first roofing, storm restoration and general contracting services across DFW and East Texas.",
    social,
  },
};

export type Site = typeof site;
