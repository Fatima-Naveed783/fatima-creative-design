/* ==========================================================================
   FATIMA CREATIVE DESIGN — Editable Site Configuration
   --------------------------------------------------------------------------
   EDIT THIS FILE to update your contact details, social links, form endpoint,
   and portfolio projects without touching any HTML or CSS!
   ========================================================================== */

window.SITE_CONFIG = {
  brandName: "Fatima Creative Design",
  tagline: "Designing Your Vision, Creating Your Identity.",
  year: "2026",

  /* ------------------------------------------------------------------------
     CONTACT DETAILS — Replace these clearly marked placeholders with your
     real contact information before publishing.
     ------------------------------------------------------------------------ */
  contact: {
    // Real studio email address (clicking opens Gmail compose directly)
    email: "fatimacreativedesign.it@gmail.com",
    emailNote: "",

    // WhatsApp number in international format with digits ONLY (no +, spaces, or dashes)
    // Example: "923001234567"
    whatsappNumber: "",
    whatsappDisplay: "Add Your WhatsApp Number",
    whatsappPrefilledMessage:
      "Hello Fatima! I visited Fatima Creative Design and would love to discuss a creative project.",
    whatsappNote: "Editable placeholder — set whatsappNumber in site-config.js",

    // Instagram profile handle (with @) and full URL
    instagramHandle: "@your_instagram_handle",
    instagramUrl: "",
    instagramNote: "Editable placeholder — set instagramUrl in site-config.js",

    // Optional: Paste a free Formspree endpoint URL (e.g., "https://formspree.io/f/xxxxxxx")
    // to receive contact form submissions directly in your inbox.
    // Leave empty ("") to validate the form and prepare a ready-to-send email via mailto:.
    formspreeEndpoint: ""
  },

  /* ------------------------------------------------------------------------
     PORTFOLIO CATEGORIES
     Keep these labels matching the "category" values inside portfolioItems.
     ------------------------------------------------------------------------ */
  portfolioCategories: [
    "All",
    "Social Media Posts",
    "Instagram Designs",
    "Logo Designs",
    "Branding Projects",
    "Marketing Creatives",
    "Banners and Promotional Designs"
  ],

  /* ------------------------------------------------------------------------
     PORTFOLIO ITEMS
     IMPORTANT: All entries below are clearly marked SAMPLE PLACEHOLDERS.
     To add a new project:
       1. Save your image inside assets/images/
       2. Copy one block below, paste it at the top or bottom of the list,
          and update title, category, image, description, and deliverable.
       3. Set isPlaceholder: false once you upload your real work!
     ------------------------------------------------------------------------ */
  portfolioItems: [
    {
      id: "sample-social-01",
      title: "Sample Editorial Post Concept",
      category: "Social Media Posts",
      image: "assets/images/portfolio-social-1.jpg",
      alt: "Sample placeholder showing a blank cream matte square card with gold border on travertine stone and beige silk",
      description:
        "Sample placeholder demonstrating a calm, luxury social media post layout built with balanced negative space, warm cream tones, and timeless styling.",
      deliverable: "Square Social Post Template (1080 × 1080)",
      isPlaceholder: true
    },
    {
      id: "sample-instagram-01",
      title: "Sample Instagram Visual Aesthetic",
      category: "Instagram Designs",
      image: "assets/images/portfolio-instagram-1.jpg",
      alt: "Sample placeholder showing cream, beige, and chocolate brown palette medallions beside a smartphone with sunlit arch visuals",
      description:
        "Sample placeholder illustrating a cohesive Instagram story and feed aesthetic pairing neutral palette direction, sunlit architecture, and harmonious color flow.",
      deliverable: "Instagram Feed & Story Aesthetic Direction",
      isPlaceholder: true
    },
    {
      id: "sample-logo-01",
      title: "Sample Gold Foil Emblem Concept",
      category: "Logo Designs",
      image: "assets/images/portfolio-logo-1.jpg",
      alt: "Sample placeholder showing a minimal gold foil abstract arch emblem debossed on cream handmade cotton paper",
      description:
        "Sample placeholder showcasing a refined, minimal emblem mark presented on textured cotton stock with subtle brushed gold foil finishing.",
      deliverable: "Primary Mark & Luxury Foil Mockup",
      isPlaceholder: true
    },
    {
      id: "sample-branding-01",
      title: "Sample Stationery Identity Suite",
      category: "Branding Projects",
      image: "assets/images/portfolio-branding-1.jpg",
      alt: "Sample placeholder showing luxury cream envelopes, chocolate brown matte business cards, beige letterpress cards, and antique gold wax seal",
      description:
        "Sample placeholder demonstrating a cohesive brand identity suite featuring business cards, envelopes, letterpress layouts, and signature gold accents.",
      deliverable: "Brand Identity & Stationery Presentation",
      isPlaceholder: true
    },
    {
      id: "sample-marketing-01",
      title: "Sample Campaign Art Direction",
      category: "Marketing Creatives",
      image: "assets/images/portfolio-marketing-1.jpg",
      alt: "Sample placeholder showing minimalist travertine arches, amber ceramic vessels, and brushed gold sphere in golden sunlight",
      description:
        "Sample placeholder highlighting a luxury promotional campaign visual designed for digital launches, seasonal announcements, and paid media placements.",
      deliverable: "Campaign Key Visual & Ad Creative",
      isPlaceholder: true
    },
    {
      id: "sample-banner-01",
      title: "Sample Promotional Web Banner",
      category: "Banners and Promotional Designs",
      image: "assets/images/portfolio-banner-1.svg",
      alt: "Sample placeholder showing a luxury promotional web banner and display ad layout in cream, beige, chocolate brown, and gold",
      description:
        "Sample placeholder depicting a clean promotional web banner and coordinated display ad composition crafted for hero headers, launches, and digital storefronts.",
      deliverable: "Responsive Web & Advertising Banner",
      isPlaceholder: true
    }
    /* ----------------------------------------------------------------------
       ADD MORE PROJECTS HERE:
       Copy any block above, paste it after a comma, update image/title/category,
       and set isPlaceholder: false once you upload your real work!
       ---------------------------------------------------------------------- */
  ]
};
