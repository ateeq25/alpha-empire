const services = {
  weddings: {
    slug: "weddings",
    name: "Weddings",
    description: "From the quiet moments to the celebrations, we capture the memories that make your wedding yours.",
    gallery: [],
    packages: [
      {
        name: "Exclusive",
        pricingType: "fixed",
        price: 950000,
        features: [
          "Full event coverage",
          "2 photographers",
          "12 × 36 wedding album",
          "2 frames (20 × 24)",
          "Online gallery",
          "Flash drive",
        ],
      },
      {
        name: "Premium",
        pricingType: "fixed",
        price: 600000,
        features: [
          "Full event coverage",
          "12 × 24 wedding album",
          "Online gallery",
          "Flash drive",
        ],
      },
      {
        name: "Pre-Wedding",
        pricingType: "fixed",
        price: 300000,
        features: ["2 outfits", "1–2 hour session", "15 edited images"],
      },
    ],
    process: [],
  },

  events: {
    slug: "events",
    name: "Events",
    description: "",
    gallery: [],
    packages: [
      {
        name: "Naming Ceremony",
        pricingType: "fixed",
        price: 300000,
        features: [
          "Full event coverage",
          "All edited images from the day",
          "Online gallery",
          "Photo album",
        ],
      },
      {
        name: "Corporate & Private",
        pricingType: "hourly",
        price: 80000,
        minimumHours: 3,
        features: ["Edited images", "Online gallery"],
      },
      {
        name: "Grand Occasion",
        pricingType: "fixed",
        price: 400000,
        features: ["Edited images", "Online gallery", "Photo album"],
      },
    ],
    process: [],
  },

  portraits: {
    slug: "portraits",
    name: "Portraits",
    description: "",
    gallery: [],
    packages: [
      {
        name: "Signature",
        pricingType: "fixed",
        price: 80000,
        features: ["1 outfit", "1 hour session", "8 edited images"],
      },
      {
        name: "Prestigious",
        pricingType: "fixed",
        price: 150000,
        features: ["2 outfits", "1–2 hour session", "12 edited images"],
      },
      {
        name: "Timeless",
        pricingType: "fixed",
        price: 200000,
        features: ["3 outfits", "16 edited images"],
      },
    ],
    process: [],
  },

  "family-portraits": {
    slug: "family-portraits",
    name: "Family Portraits",
    description: "",
    gallery: [],
    packages: [
      {
        name: "Package 1",
        pricingType: "fixed",
        price: 100000,
        features: ["1 outfit", "1 hour session", "7 edited images"],
      },
      {
        name: "Package 2",
        pricingType: "fixed",
        price: 180000,
        features: ["2 outfits", "2 hour session", "15 edited images"],
      },
      {
        name: "Package 3",
        pricingType: "fixed",
        price: 240000,
        features: ["3 outfits", "3 hour session", "21 edited images"],
      },
    ],
    process: [],
  },

  fashion: {
    slug: "fashion",
    name: "Fashion",
    description: "",
    gallery: [],
    packages: [
      {
        name: "Fashion Photoshoot",
        pricingType: "per-outfit",
        price: 50000,
        features: ["4 edited images per outfit"],
      },
      {
        name: "Highlight Video",
        pricingType: "per-outfit",
        price: 60000,
        features: ["Highlight video per outfit"],
      },
    ],
    process: [],
  },

  graduations: {
    slug: "graduations",
    name: "Graduations",
    description: "",
    gallery: [],
    packages: [
      {
        name: "Signature",
        pricingType: "fixed",
        price: 80000,
        features: [
          "1 outfit",
          "1 hour session",
          "8 edited images",
          "Group pictures",
        ],
      },
      {
        name: "Prestigious",
        pricingType: "fixed",
        price: 150000,
        features: [
          "2 outfits",
          "1–2 hour session",
          "12 edited images",
          "Group pictures",
        ],
      },
      {
        name: "Timeless",
        pricingType: "fixed",
        price: 200000,
        features: ["3 outfits", "16 edited images", "Group pictures"],
      },
    ],
    process: [],
  },
};

export default services;
