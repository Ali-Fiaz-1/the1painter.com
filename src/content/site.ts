// Single source of truth for facts taken from the live site (the1painter.com).
// Do not add claims here that are not on the old site.

export const site = {
  name: "The Number 1 Painter",
  fullName: "The Number 1 Painter & Remodeling",
  tagline: "Because nobody wants Number 2 on your house!",
  phone: "918-800-2714",
  phoneHref: "tel:+19188002714",
  gmbUrl: "https://share.google/CveILjtoSKnWoPIT9",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6450.041660285187!2d-95.7968928883606!3d36.06859601328623!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87b68bc87450a827%3A0x531ac31a495bc1e5!2sThe%20Number%201%20Painter!5e0!3m2!1sen!2s!4v1797880037574!5m2!1sen!2s",
  region: "Greater Tulsa, Oklahoma",
  bookingUrl:
    "https://book.housecallpro.com/book/The-1-Painter/33b4c150835943f8a9e95fd988ba1a79?v2=true",
  disclaimer:
    "The Number 1 Painter helps homeowners connect with independent painting and remodeling professionals. Professionals in our referral network are screened and evaluated before they are eligible to receive homeowner project opportunities. Painting and remodeling work is performed by independent professionals matched with homeowners through The Number 1 Painter.",
  footerStatement: "We connect homeowners with qualified independent professionals",
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/locations" },
  { label: "Our Standard", href: "/professional-standards" },
  { label: "Reviews", href: "/reviews" },
  { label: "Projects", href: "/gallery" },
  { label: "About Us", href: "/about-us" },
  { label: "How It Works", href: "/how-it-works" },
];

export const trustChips = [
  "Independent Professionals",
  "Background Checked",
  "Qualifications Evaluated",
  "Project Matching",
];

export const trustStrip = [
  "Locally Served",
  "Professionally Standardized",
  "Clear Written Scope",
  "Final Walkthrough",
  "5-Year Warranty",
];

export const standardChecklist = [
  "Identify the surface and its condition before choosing a system.",
  "Define preparation instead of hiding it inside the word “paint.”",
  "Match primer, coating and sheen to the application.",
  "Protect the home and keep the worksite organized.",
  "Inspect the work and finish with a customer walkthrough.",
  "Back qualifying workmanship with a 5-year warranty.",
];

export const steps = [
  {
    title: "Tell us about your project",
    body: "Submit the painting or remodeling work you need.",
  },
  {
    title: "We review your needs",
    body: "We review the project information and identify an appropriate independent professional from our network.",
  },
  {
    title: "We match your project",
    body: "Once you are ready to move forward, your project is referred to a qualified independent professional.",
  },
  {
    title: "Your professional contacts you",
    body: "The matched professional discusses pricing, scheduling, project details and the work to be performed.",
  },
];

export const questions = [
  {
    q: "What exactly is included in the scope?",
    a: "A useful proposal should identify the surfaces or project areas, major preparation or repair assumptions, finish expectations and meaningful exclusions. Price is easier to compare when the work being priced is actually comparable.",
  },
  {
    q: "Who is responsible when one trade affects another?",
    a: "On multi-trade projects, coordination matters. A wall repair can affect trim; carpentry can affect paint; demolition can expose conditions that change the plan. Defining responsibility early helps reduce surprises.",
  },
  {
    q: "How will the finished work be reviewed?",
    a: "Our process emphasizes quality-control expectations and a final walkthrough so completion is a defined step rather than an assumption.",
  },
  {
    q: "Is The Number 1 Painter the company that does the work?",
    a: "No. We are a referral and professional-matching service. Painting and remodeling work is performed by independent professionals matched with homeowners through The Number 1 Painter.",
  },
  {
    q: "How are the professionals in your network screened?",
    a: "Professionals in our referral network are background checked and have their qualifications evaluated before they are eligible to receive homeowner project opportunities.",
  },
  {
    q: "What happens after I submit my project?",
    a: "We review the project information, identify an appropriate independent professional from our network, and that professional contacts you to discuss the work.",
  },
  {
    q: "Which projects and areas do you cover?",
    a: "We help with interior and exterior painting, cabinet painting, bathroom and kitchen remodeling, deck building, carpentry, general remodeling and general contracting across Greater Tulsa. Availability depends on the project and the professional.",
  },
  {
    q: "Is the work backed by a warranty?",
    a: "Qualifying work may include a 5-year workmanship warranty provided under the applicable project terms.",
  },
];

export const learningVideos = [
  {
    title: "Why All Paint Isn't the Same",
    body: "Paint type, chemistry and intended use can change adhesion, durability, washability and appearance.",
    src: "general-paint-fundamentals",
    poster: "/img/video-paint-fundamentals.jpg",
  },
  {
    title: "Why Preparation Matters",
    body: "The finish coat gets the attention. The work underneath it often determines how the project looks and lasts.",
    src: "surface-prep-standards",
    poster: "/img/video-surface-prep.jpg",
  },
  {
    title: "What Makes a Professional Painter?",
    body: "See the framework behind preparation, workmanship, customer care and accountability.",
    src: "professional-painter-overview",
    poster: "/img/video-professional-overview.jpg",
  },
  // Further training clips listed on the old site's Customer Learning Center.
  // Titles come from the clip file names; no extra claims are made about them.
  {
    title: "Paint Fundamentals in 59 Seconds",
    body: "A short selection from our professional training.",
    src: "paint-fundamentals-59sec",
    poster: "",
  },
  {
    title: "Exterior Paint Systems and UV Protection",
    body: "A short selection from our professional training.",
    src: "exterior-paint-systems-uv-protection",
    poster: "",
  },
  {
    title: "Painting Safety Overview",
    body: "A short selection from our professional training.",
    src: "painting-safety-overview",
    poster: "",
  },
  {
    title: "Professional Painting Quality Control",
    body: "A short selection from our professional training.",
    src: "professional-painting-quality-control",
    poster: "",
  },
  {
    title: "Wood, Trim and Cabinet Painting",
    body: "A short selection from our professional training.",
    src: "wood-trim-cabinet-painting",
    poster: "",
  },
];

// Old site hosts the video files; staging links to them until we self-host.
export const OLD_SITE_VIDEO_BASE = "https://www.the1painter.com/assets/videos/";
