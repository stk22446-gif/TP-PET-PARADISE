/**
 * ============================================================================
 * TP PET PARADISE — Main Application Script
 * ----------------------------------------------------------------------------
 * Single consolidated JavaScript bundle containing:
 *   1. Store Configuration (WhatsApp number, store info, currency, storage)
 *   2. Product Categories & Full Catalogue Data
 *   3. Clean URL Routing Helpers (for Vercel clean URLs without .html)
 *   4. WhatsApp Click-to-Chat Ordering Builder (No API)
 *   5. Shopping Cart & Responsive Slide-Over Drawer (localStorage)
 *   6. Shared Navigation, Homepage, Catalogue, Product Details & Contact Logic
 * ============================================================================
 */

(function () {
  "use strict";

  /* ==========================================================================
     1. STORE CONFIGURATION
     --------------------------------------------------------------------------
     Update `whatsappNumber` using international digits ONLY (no "+", spaces,
     or dashes). Example for India (+91 98765 43210): "919876543210".
     ========================================================================== */
  var TP_CONFIG = {
    brandName: "TP PET PARADISE",
    tagline: "A WORLD OF PETS & AQUATICS",
    whatsappNumber: "919876543210",
    phoneDisplay: "+91 98765 43210",
    email: "hello@tppetparadise.in",
    location: "India — In-Store Pickup & Local Delivery Enquiries",
    hours: "Monday – Sunday, 10:00 AM – 8:30 PM",
    announcementText:
      "In-store pickup & direct WhatsApp ordering for Aquatics, Birds, Small Pets & Habitats.",
    currencyCode: "INR",
    currencySymbol: "₹",
    cartStorageKey: "tp_pet_paradise_cart_v1",
    promoBanner: {
      eyebrow: "TP PET PARADISE",
      title: "Everything Your Pets Need, All in One Place.",
      text: "Explore 25 aquarium fish varieties, 10 dry fish foods, fish bowls, Indian glass tanks, birds, small pets, and bird cages — ready for quick WhatsApp order confirmation.",
      ctaLabel: "Shop All Products",
      ctaUrl: "/products"
    }
  };

  /* ==========================================================================
     2. PRODUCT CATEGORIES & CATALOGUE DATA
     --------------------------------------------------------------------------
     No prices or stock counts are invented. Set `price` to a numeric INR value
     (e.g. 450) or configure `varietyPrices` to display live prices & totals.
     ========================================================================== */
  var TP_CATEGORIES = [
    {
      id: "aquarium-fish",
      name: "Aquarium & Fish",
      shortName: "Aquarium & Fish",
      tagline:
        "25 fish varieties, Indian glass tanks, bowls, lighting, filtration & treatments.",
      image: "/assets/images/hero-aquarium.jpg"
    },
    {
      id: "birds",
      name: "Birds",
      shortName: "Birds",
      tagline:
        "Budgies, cockatiels, lovebirds, conures, hand-tamed companions & avian calcium.",
      image: "/assets/images/cat-birds.jpg"
    },
    {
      id: "small-pets",
      name: "Small Pets",
      shortName: "Small Pets",
      tagline:
        "Healthy hamsters, guinea pigs, gerbils & domestic rabbits raised with care.",
      image: "/assets/images/cat-small-pets.jpg"
    },
    {
      id: "cages-accessories",
      name: "Cages & Accessories",
      shortName: "Cages & Accessories",
      tagline:
        "Bird cages, house cages, species breeding boxes & small-pet essentials.",
      image: "/assets/images/cat-cages.jpg"
    }
  ];

  var TP_PRODUCTS = [
    /* ---------------- AQUARIUM & FISH (25 INDIVIDUAL VARIETIES) ---------------- */
    {
      id: "aq-fish-fancy-guppy",
      name: "Fancy Guppy",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-livebearers.jpg",
      gallery: ["/assets/images/fish-livebearers.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Active, colourful freshwater livebearer well suited to community and planted Indian home aquariums.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: true,
      careNotes: "Peaceful community fish; thrives in cycled freshwater tanks at 24–27°C."
    },
    {
      id: "aq-fish-black-molly",
      name: "Black Molly",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-livebearers.jpg",
      gallery: ["/assets/images/fish-livebearers.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Velvety black freshwater livebearer appreciated for calm temperament and algae-nibbling habits.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Hardy community fish suited to beginner and planted freshwater tanks."
    },
    {
      id: "aq-fish-silver-dalmatian-molly",
      name: "Silver Dalmatian Molly",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-livebearers.jpg",
      gallery: ["/assets/images/fish-livebearers.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Spotted silver-and-black livebearer bringing crisp contrast to green planted aquariums.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Peaceful temperament; pairs well with guppies, platies, and swordtails."
    },
    {
      id: "aq-fish-coral-red-platy",
      name: "Coral Red Platy",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-livebearers.jpg",
      gallery: ["/assets/images/fish-livebearers.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Bright coral-red community platy that stays compact and active across mid-water levels.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Easy to keep in cycled freshwater aquariums with gentle filtration."
    },
    {
      id: "aq-fish-red-wag-swordtail",
      name: "Red Wag Swordtail",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-livebearers.jpg",
      gallery: ["/assets/images/fish-livebearers.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Vibrant red swordtail with contrasting black fins, suited to spacious community tanks.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Active swimmer; keep tanks covered as swordtails can jump."
    },
    {
      id: "aq-fish-neon-tetra",
      name: "Neon Tetra",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-tetras.jpg",
      gallery: ["/assets/images/fish-tetras.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Iridescent blue-and-red schooling fish prized for peaceful movement in planted aquariums.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: true,
      careNotes: "Best kept in small schools of 5 or more in clean, well-oxygenated water."
    },
    {
      id: "aq-fish-cardinal-tetra",
      name: "Cardinal Tetra",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-tetras.jpg",
      gallery: ["/assets/images/fish-tetras.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Vivid full-stripe red and electric-blue schooling tetra for planted community tanks.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Prefers stable water parameters and soft aquarium lighting."
    },
    {
      id: "aq-fish-zebra-danio",
      name: "Zebra Danio",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-tetras.jpg",
      gallery: ["/assets/images/fish-tetras.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Energetic striped schooling fish well suited to beginner freshwater aquariums.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Hardy upper-level swimmer; thrives in small groups."
    },
    {
      id: "aq-fish-harlequin-rasbora",
      name: "Harlequin Rasbora",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-tetras.jpg",
      gallery: ["/assets/images/fish-tetras.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Copper-tinted peaceful schooling fish with a distinctive dark wedge marking.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Calm mid-water schooler suited to planted community setups."
    },
    {
      id: "aq-fish-rummy-nose-tetra",
      name: "Rummy Nose Tetra",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-tetras.jpg",
      gallery: ["/assets/images/fish-tetras.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Tight-schooling silver tetra accented by a bright crimson nose and patterned tail.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Appreciates clean, well-filtered water and peaceful tank mates."
    },
    {
      id: "aq-fish-halfmoon-betta",
      name: "Halfmoon Betta",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-betta-gourami.jpg",
      gallery: ["/assets/images/fish-betta-gourami.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Flowing 180-degree caudal-fin Betta ideal as a single centrepiece fish.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: true,
      careNotes: "Male Bettas should be housed individually in clean, gently filtered water."
    },
    {
      id: "aq-fish-crowntail-betta",
      name: "Crowntail Betta",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-betta-gourami.jpg",
      gallery: ["/assets/images/fish-betta-gourami.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Distinctive ray-edged finnage Betta suited to desktop bowls or nano tanks.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "House singly with smooth decor to protect delicate fin rays."
    },
    {
      id: "aq-fish-dwarf-gourami",
      name: "Dwarf Gourami",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-betta-gourami.jpg",
      gallery: ["/assets/images/fish-betta-gourami.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Compact labyrinth fish with alternating iridescent blue and orange-red stripes.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Enjoys calm planted tanks with gentle surface flow."
    },
    {
      id: "aq-fish-pearl-gourami",
      name: "Pearl Gourami",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-betta-gourami.jpg",
      gallery: ["/assets/images/fish-betta-gourami.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Graceful mosaic-patterned gourami suited to 18-inch and 24-inch community tanks.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Peaceful temperament; thrives with floating plants and calm tank mates."
    },
    {
      id: "aq-fish-blue-paradise-gourami",
      name: "Blue Paradise Gourami",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-betta-gourami.jpg",
      gallery: ["/assets/images/fish-betta-gourami.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Hardy, expressive labyrinth fish featuring rich blue-and-crimson barring.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Tolerates a wide temperature range; keep with similarly sized tank mates."
    },
    {
      id: "aq-fish-oranda-goldfish",
      name: "Oranda Goldfish",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-goldfish-koi.jpg",
      gallery: ["/assets/images/fish-goldfish-koi.jpg", "/assets/images/fish-tank-indian.jpg"],
      description: "Classic rounded-body fancy goldfish with flowing double tail finnage.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Coldwater fish that appreciates strong aeration and spacious glass tanks."
    },
    {
      id: "aq-fish-red-cap-oranda",
      name: "Red Cap Oranda",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-goldfish-koi.jpg",
      gallery: ["/assets/images/fish-goldfish-koi.jpg", "/assets/images/fish-tank-indian.jpg"],
      description: "Pearl-white fancy goldfish crowned with a vivid crimson headgrowth.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Best kept in well-filtered coldwater setups with regular water changes."
    },
    {
      id: "aq-fish-ryukin-goldfish",
      name: "Ryukin Goldfish",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-goldfish-koi.jpg",
      gallery: ["/assets/images/fish-goldfish-koi.jpg", "/assets/images/fish-tank-indian.jpg"],
      description: "Deep-bodied ornamental goldfish prized for high dorsal silhouette and bright scales.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Feed sinking or soaked pellets to support healthy digestion."
    },
    {
      id: "aq-fish-shubunkin-goldfish",
      name: "Shubunkin Goldfish",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-goldfish-koi.jpg",
      gallery: ["/assets/images/fish-goldfish-koi.jpg", "/assets/images/fish-tank-indian.jpg"],
      description: "Single-tail calico goldfish displaying red, white, blue, and black mottling.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Active coldwater swimmer suited to 24-inch tanks or garden ponds."
    },
    {
      id: "aq-fish-kohaku-koi",
      name: "Kohaku Koi",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-goldfish-koi.jpg",
      gallery: ["/assets/images/fish-goldfish-koi.jpg", "/assets/images/fish-tank-indian.jpg"],
      description: "Traditional white-and-red ornamental koi variety for spacious tanks and ponds.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Requires strong filtration, high dissolved oxygen, and generous swimming room."
    },
    {
      id: "aq-fish-marble-angelfish",
      name: "Marble Angelfish",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-cichlids.jpg",
      gallery: ["/assets/images/fish-cichlids.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Tall-finned black, silver, and gold marbled freshwater angelfish.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Best housed in taller 18-inch or 24-inch aquariums with peaceful medium fish."
    },
    {
      id: "aq-fish-tiger-oscar-cichlid",
      name: "Tiger Oscar Cichlid",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-cichlids.jpg",
      gallery: ["/assets/images/fish-cichlids.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Interactive, dark-olive and orange-mottled South American cichlid.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Requires a spacious aquarium with robust filtration."
    },
    {
      id: "aq-fish-electric-yellow-cichlid",
      name: "Electric Yellow Cichlid",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-cichlids.jpg",
      gallery: ["/assets/images/fish-cichlids.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Bright lemon-yellow African cichlid with a crisp black dorsal accent.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Thrives in rocky hardwater cichlid setups."
    },
    {
      id: "aq-fish-bristlenose-pleco",
      name: "Bristlenose Pleco",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-cichlids.jpg",
      gallery: ["/assets/images/fish-cichlids.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Compact algae-grazing catfish that helps keep tank glass and driftwood clean.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Appreciates driftwood and sinking spirulina wafers."
    },
    {
      id: "aq-fish-corydoras-catfish",
      name: "Corydoras Catfish",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Fish",
      image: "/assets/images/fish-cichlids.jpg",
      gallery: ["/assets/images/fish-cichlids.jpg", "/assets/images/hero-aquarium.jpg"],
      description: "Peaceful bottom-dwelling scavenger that sifts fine substrate without disturbing plants.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Best kept in small groups on smooth sand or rounded gravel."
    },

    /* ---------------- DRY FISH FOOD (10 INDIVIDUAL VARIETIES) ---------------- */
    {
      id: "aq-food-floating-mini-pellets",
      name: "Floating Mini Pellets (Daily)",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Dry Fish Food",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description: "Balanced everyday floating mini pellets for tropical community fish.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: true,
      careNotes: "Feed only what fish consume within 2–3 minutes."
    },
    {
      id: "aq-food-tropical-micro-flakes",
      name: "Tropical Micro Flakes",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Dry Fish Food",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description: "Crisp multi-ingredient flakes suited to tetras, guppies, rasboras, and danios.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Slow-sinking flakes for surface and mid-water feeders."
    },
    {
      id: "aq-food-goldfish-growth-pellets",
      name: "Goldfish Growth Pellets",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Dry Fish Food",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description: "Easily digestible dry pellets formulated for Oranda, Ryukin, and Shubunkin goldfish.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Low-waste formula that helps keep coldwater tanks clear."
    },
    {
      id: "aq-food-spirulina-algae-wafers",
      name: "Spirulina Algae Wafers",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Dry Fish Food",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description: "Nutrient-rich sinking spirulina discs for plecos, mollies, and herbivorous fish.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Drop one wafer near bottom cover after lights dim."
    },
    {
      id: "aq-food-colour-enhancing-pellets",
      name: "Colour-Enhancing Red Pellets",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Dry Fish Food",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description: "Carotenoid-rich dry pellets designed to bring out natural reds and oranges.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Suitable for cichlids, goldfish, platies, and swordtails."
    },
    {
      id: "aq-food-freeze-dried-bloodworms",
      name: "Freeze-Dried Bloodworms",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Dry Fish Food",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description: "High-protein freeze-dried bloodworm treat for bettas, tetras, and angelfish.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Offer 2–3 times weekly as a conditioning supplement."
    },
    {
      id: "aq-food-freeze-dried-tubifex",
      name: "Freeze-Dried Tubifex Cubes",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Dry Fish Food",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description: "Press-on tubifex worm cubes for community fish, oscars, and goldfish.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Press lightly against inner glass or float for group feeding."
    },
    {
      id: "aq-food-betta-bio-gold",
      name: "Betta Bio-Gold Pellets",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Dry Fish Food",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description: "Micro-sized floating pellets tailored specifically for Halfmoon and Crowntail Bettas.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Feed 3–4 pellets once or twice daily."
    },
    {
      id: "aq-food-sinking-bottom-pellets",
      name: "Sinking Bottom-Feeder Pellets",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Dry Fish Food",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description: "Fast-sinking protein and vegetable pellets for Corydoras and bottom dwellers.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Reaches substrate quickly without clouding water."
    },
    {
      id: "aq-food-high-protein-fry-crumbles",
      name: "High-Protein Fry Crumbles",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Dry Fish Food",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description: "Ultra-fine dry micro-crumbles formulated for guppy, molly, and platy fry.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Feed tiny pinches 2–3 times daily."
    },

    /* ---------------- FISH BOWLS (4 SEPARATE SIZES) ---------------- */
    {
      id: "aq-bowl-4",
      name: "Fish Bowl – 4",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Fish Bowls",
      sizeLabel: "Size 4",
      image: "/assets/images/fish-bowl.jpg",
      gallery: ["/assets/images/fish-bowl.jpg", "/assets/images/fish-betta-gourami.jpg"],
      description: "Compact crystal-clear round glass fish bowl (Size 4) for desktop spaces.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Pair with Anti-Chlorine conditioner during every water change."
    },
    {
      id: "aq-bowl-6",
      name: "Fish Bowl – 6",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Fish Bowls",
      sizeLabel: "Size 6",
      image: "/assets/images/fish-bowl.jpg",
      gallery: ["/assets/images/fish-bowl.jpg", "/assets/images/fish-betta-gourami.jpg"],
      description: "Medium crystal-clear round glass fish bowl (Size 6) for Betta or moss setups.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Rinse with plain water before filling; avoid harsh detergents."
    },
    {
      id: "aq-bowl-8",
      name: "Fish Bowl – 8",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Fish Bowls",
      sizeLabel: "Size 8",
      image: "/assets/images/fish-bowl.jpg",
      gallery: ["/assets/images/fish-bowl.jpg", "/assets/images/fish-betta-gourami.jpg"],
      description: "Spacious crystal-clear round glass fish bowl (Size 8) for tabletop aquascapes.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Compatible with small air stones and fine-mesh 3-inch nets."
    },
    {
      id: "aq-bowl-10",
      name: "Fish Bowl – 10",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Fish Bowls",
      sizeLabel: "Size 10",
      image: "/assets/images/fish-bowl.jpg",
      gallery: ["/assets/images/fish-bowl.jpg", "/assets/images/fish-betta-gourami.jpg"],
      description: "Large crystal-clear round glass fish bowl (Size 10) offering generous water volume.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Place on a flat, sturdy surface away from direct afternoon sunlight."
    },

    /* ---------------- INDIAN FISH TANKS (3 SEPARATE SIZES) ---------------- */
    {
      id: "aq-tank-12x6",
      name: "Indian Fish Tank – 12 × 6 Inches",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Indian Fish Tanks",
      sizeLabel: "12 × 6 Inches",
      image: "/assets/images/fish-tank-indian.jpg",
      gallery: ["/assets/images/fish-tank-indian.jpg", "/assets/images/about-store.jpg"],
      description: "Compact 12 × 6 inch handcrafted Indian glass aquarium sealed with aquarium-grade silicone.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Ideal for desks, shelves, and small community or Betta setups."
    },
    {
      id: "aq-tank-18x9",
      name: "Indian Fish Tank – 18 × 9 Inches",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Indian Fish Tanks",
      sizeLabel: "18 × 9 Inches",
      image: "/assets/images/fish-tank-indian.jpg",
      gallery: ["/assets/images/fish-tank-indian.jpg", "/assets/images/aquarium-light.jpg"],
      description: "Mid-sized 18 × 9 inch handcrafted Indian glass aquarium for planted home setups.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: true,
      careNotes: "Compatible with internal power filters, HOB filters, and LED tank lights."
    },
    {
      id: "aq-tank-24x12",
      name: "Indian Fish Tank – 24 × 12 Inches",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Indian Fish Tanks",
      sizeLabel: "24 × 12 Inches",
      image: "/assets/images/fish-tank-indian.jpg",
      gallery: ["/assets/images/fish-tank-indian.jpg", "/assets/images/about-store.jpg"],
      description: "Spacious 24 × 12 inch handcrafted Indian glass aquarium for schooling fish, angelfish, or goldfish.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Place on a level cushioned stand away from direct sunlight."
    },
    {
      id: "aq-lights",
      name: "Aquarium LED Lights",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Lighting & Hardware",
      image: "/assets/images/aquarium-light.jpg",
      gallery: [
        "/assets/images/aquarium-light.jpg",
        "/assets/images/hero-aquarium.jpg",
        "/assets/images/fish-tank-indian.jpg"
      ],
      description:
        "Energy-efficient aquarium lighting in four practical styles to enhance fish colouration and support live aquatic plants.",
      price: null,
      varieties: [
        "Clip-On Nano LED Light",
        "Submersible White & Blue LED Tube",
        "Full-Spectrum Planted Tank LED",
        "Hood-Mount Multi-Colour LED Bar"
      ],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Run aquarium lights 6–8 hours daily on a consistent schedule to minimize algae growth."
    },
    {
      id: "aq-filter-pads",
      name: "Aquarium Filter Pads",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Filtration & Media",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "High-density mechanical filter wool pad that traps fine suspended debris to keep aquarium water polished and clear.",
      price: null,
      varieties: ["Fine Filter Wool Pad (Cut-to-Fit)"],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Can be trimmed to fit top filters, HOB trays, and sump compartments. Rinse in dechlorinated water or replace as needed."
    },
    {
      id: "aq-filters",
      name: "Aquarium Filters",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Filters, Pumps & Heaters (4 of 8 Varieties)",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Reliable mechanical and biological aquarium filtration units matched to bowls, 12×6, 18×9, and 24×12 Indian glass tanks.",
      price: null,
      varieties: [
        "Internal Submersible Power Filter",
        "Hang-On-Back (HOB) Waterfall Filter",
        "Bio-Foam Sponge Filter",
        "Overhead Top-Tray Tank Filter"
      ],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Always rinse filter sponges in old tank water rather than chlorinated tap water to preserve beneficial bacteria."
    },
    {
      id: "aq-pumps",
      name: "Aquarium Air & Water Pumps",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Filters, Pumps & Heaters (3 of 8 Varieties)",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Quiet-running aeration and water circulation pumps designed to maintain healthy dissolved oxygen levels across freshwater tanks.",
      price: null,
      varieties: [
        "Single-Outlet Quiet Air Pump",
        "Dual-Outlet Adjustable Air Pump",
        "Submersible Water Circulation Pump"
      ],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Position external air pumps above tank water level or use a check valve for safe operation."
    },
    {
      id: "aq-heaters",
      name: "Submersible Aquarium Heater",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Filters, Pumps & Heaters (1 of 8 Varieties)",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Automatic thermostat submersible heater that maintains stable tropical water temperatures during winter months and air-conditioned rooms.",
      price: null,
      varieties: ["Automatic Thermostat Submersible Heater"],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Submerge fully before switching on and unplug 10 minutes before performing water changes."
    },
    {
      id: "aq-fish-nets",
      name: "Aquarium Fish Nets",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Maintenance Tools",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Soft, fine-mesh nylon aquarium nets engineered to cradle delicate fins safely during tank transfers and surface skimming.",
      price: null,
      varieties: [
        "3 inch Fine-Mesh Net",
        "4 inch Fine-Mesh Net",
        "5 inch Fine-Mesh Net"
      ],
      availability: "Available in Store",
      featured: false,
      careNotes: "Rinse in clean water after use and hang dry away from direct heat."
    },
    {
      id: "aq-med-anti-chlorine",
      name: "Anti-Chlorine Water Conditioner",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Medicines & Care",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Essential tap-water dechlorinator that neutralizes chlorine and chloramines immediately before adding water to fish bowls or tanks.",
      price: null,
      varieties: ["Anti-Chlorine Water Conditioner"],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Dose fresh tap water before introducing fish or topping up evaporated aquarium water."
    },
    {
      id: "aq-med-anti-fungal",
      name: "Anti-Fungal Medicine (Blue Medicine)",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Medicines & Care",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Targeted methylene-blue style aquarium treatment formulated for fin rot, cottony fungal patches, and quarantine bath care.",
      price: null,
      varieties: ["Anti-Fungal (Blue Medicine)"],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Remove activated carbon during treatment and follow the bottle dosage per tank volume."
    },
    {
      id: "aq-med-anti-spec",
      name: "Anti-Spec Medicine (Yellow Medicine)",
      category: "aquarium-fish",
      categoryLabel: "Aquarium & Fish",
      subcategory: "Aquarium Medicines & Care",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Broad-spectrum yellow aquarium remedy used for white-spot (ich), external parasites, and stressed newly acclimated fish.",
      price: null,
      varieties: ["Anti-Spec (Yellow Medicine)"],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Maintain good aeration while medicating and perform a partial water change after the treatment course."
    },

    /* ---------------- BIRDS ---------------- */
    {
      id: "bird-budgies",
      name: "Budgies (Budgerigars)",
      category: "birds",
      categoryLabel: "Birds",
      subcategory: "Companion Birds",
      image: "/assets/images/bird-budgies.jpg",
      gallery: [
        "/assets/images/bird-budgies.jpg",
        "/assets/images/cat-birds.jpg",
        "/assets/images/cage-bird.jpg"
      ],
      description:
        "Lively, social budgerigars raised on clean seed and mineral-balanced diets. Well suited for first-time bird keepers and aviary pairs.",
      price: null,
      varieties: [
        "Classic Green & Yellow Budgie",
        "Sky Blue & White Budgie",
        "Lutino / Albino Budgie",
        "Rainbow / Pied Budgie"
      ],
      availability: "Available in Store",
      featured: true,
      careNotes:
        "Thrives in a 1.5 ft or 2 ft cage with natural wooden perches, fresh millet mix, and cuttlefish bone."
    },
    {
      id: "bird-cockatiels",
      name: "Cockatiels",
      category: "birds",
      categoryLabel: "Birds",
      subcategory: "Companion Birds",
      image: "/assets/images/bird-cockatiel.jpg",
      gallery: [
        "/assets/images/bird-cockatiel.jpg",
        "/assets/images/cat-birds.jpg",
        "/assets/images/cage-bird.jpg"
      ],
      description:
        "Gentle, whistling cockatiels known for expressive crests and calm household temperament across classic colour mutations.",
      price: null,
      varieties: [
        "Normal Grey Cockatiel",
        "Lutino Cockatiel",
        "Pearl Cockatiel",
        "Pied Cockatiel"
      ],
      availability: "Available in Store",
      featured: true,
      careNotes:
        "Enjoys daily out-of-cage interaction, spacious 2 ft or house cages, leafy greens, and calcium blocks."
    },
    {
      id: "bird-african-lovebirds",
      name: "African Lovebirds",
      category: "birds",
      categoryLabel: "Birds",
      subcategory: "Companion Birds",
      image: "/assets/images/cat-birds.jpg",
      gallery: [
        "/assets/images/cat-birds.jpg",
        "/assets/images/bird-budgies.jpg",
        "/assets/images/cage-bird.jpg"
      ],
      description:
        "Brightly plumaged, affectionate African Lovebirds available in bonded pairs or individual birds.",
      price: null,
      varieties: [
        "Peach-Faced Lovebird",
        "Fischer's Lovebird",
        "Masked Lovebird"
      ],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Active climbers that appreciate chewable wooden toys, bathing dishes, and secure latched cages."
    },
    {
      id: "bird-small-conures",
      name: "Small Conures",
      category: "birds",
      categoryLabel: "Birds",
      subcategory: "Companion Birds",
      image: "/assets/images/cat-birds.jpg",
      gallery: [
        "/assets/images/cat-birds.jpg",
        "/assets/images/bird-cockatiel.jpg",
        "/assets/images/cage-bird.jpg"
      ],
      description:
        "Intelligent, playful Pyrrhura conures celebrated for quiet apartment-friendly vocalizations and curious personalities.",
      price: null,
      varieties: [
        "Green-Cheeked Conure",
        "Pineapple Green-Cheek Conure",
        "Cinnamon Green-Cheek Conure"
      ],
      availability: "Check Store Availability",
      featured: false,
      careNotes:
        "Requires daily mental enrichment, fresh fruits and pellets, and a roomy 2 ft or house-style enclosure."
    },
    {
      id: "bird-sun-conures",
      name: "Sun Conures",
      category: "birds",
      categoryLabel: "Birds",
      subcategory: "Companion Birds",
      image: "/assets/images/bird-cockatiel.jpg",
      gallery: [
        "/assets/images/bird-cockatiel.jpg",
        "/assets/images/cat-birds.jpg"
      ],
      description:
        "Radiant golden-orange Sun Conures known for strong family bonding, vibrant plumage, and playful energy.",
      price: null,
      varieties: ["Juvenile Sun Conure", "Breeding Pair Inquiry"],
      availability: "Check Store Availability",
      featured: false,
      careNotes:
        "Needs generous perch space, avian calcium support, and regular social engagement."
    },
    {
      id: "bird-tamed",
      name: "Hand-Tamed Companion Birds",
      category: "birds",
      categoryLabel: "Birds",
      subcategory: "Tamed Birds (4 Varieties)",
      image: "/assets/images/bird-cockatiel.jpg",
      gallery: [
        "/assets/images/bird-cockatiel.jpg",
        "/assets/images/bird-budgies.jpg",
        "/assets/images/cat-birds.jpg"
      ],
      description:
        "Socialized, finger-friendly hand-tamed birds accustomed to gentle handling and calm indoor environments across four sought-after species.",
      price: null,
      varieties: [
        "Hand-Tamed Budgie",
        "Hand-Tamed Cockatiel",
        "Hand-Tamed African Lovebird",
        "Hand-Tamed Small Conure"
      ],
      availability: "Check Store Availability",
      featured: true,
      careNotes:
        "Inquire on WhatsApp for currently weaned hand-tamed birds ready for home pickup."
    },
    {
      id: "bird-calcium",
      name: "Bird Calcium Supplement",
      category: "birds",
      categoryLabel: "Birds",
      subcategory: "Avian Nutrition",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Bio-available avian calcium supplement supporting strong bone growth, feather development, and healthy eggshell formation.",
      price: null,
      varieties: [
        "Liquid Avian Calcium Drops",
        "Water-Soluble Calcium Powder"
      ],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Mix into drinking water or sprinkle lightly over soft food as advised for breeding and moulting seasons."
    },
    {
      id: "bird-cuttlefish-bone",
      name: "Natural Cuttlefish Bone",
      category: "birds",
      categoryLabel: "Birds",
      subcategory: "Avian Nutrition",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Sun-dried natural cuttlebone offering essential dietary calcium while keeping bird beaks naturally trimmed and occupied.",
      price: null,
      varieties: [
        "Single Cuttlefish Bone with Clip",
        "Value Multi-Pack Cuttlefish Bone"
      ],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Attach vertically inside the cage bars near a favourite perch; replace once worn down or soiled."
    },
    {
      id: "bird-calcium-blocks",
      name: "Bird Calcium & Mineral Blocks",
      category: "birds",
      categoryLabel: "Birds",
      subcategory: "Avian Nutrition",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Pressed mineral and calcium pecking blocks formulated for budgies, cockatiels, lovebirds, and conures.",
      price: null,
      varieties: ["Pure Calcium Pecking Block", "Mineral & Trace-Grit Block"],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Provides trace minerals alongside steady beak conditioning throughout the year."
    },

    /* ---------------- SMALL PETS ---------------- */
    {
      id: "sp-hamsters",
      name: "Hamsters",
      category: "small-pets",
      categoryLabel: "Small Pets",
      subcategory: "Small Companions",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Healthy, active hamsters accustomed to clean bedding and balanced seed diets — ideal low-footprint companions for attentive homes.",
      price: null,
      varieties: [
        "Syrian (Teddy Bear) Hamster",
        "Dwarf Winter White Hamster",
        "Roborovski Dwarf Hamster"
      ],
      availability: "Available in Store",
      featured: true,
      careNotes:
        "Syrian hamsters must be housed singly. Provide an appropriately sized exercise wheel, soft bedding, and fresh water."
    },
    {
      id: "sp-guinea-pigs",
      name: "Guinea Pigs",
      category: "small-pets",
      categoryLabel: "Small Pets",
      subcategory: "Small Companions",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Gentle, vocal guinea pigs that love social companionship, crisp vegetables, and spacious floor-level habitats.",
      price: null,
      varieties: [
        "American Smooth-Coat Guinea Pig",
        "Abyssinian Rosette Guinea Pig",
        "Peruvian Long-Haired Guinea Pig"
      ],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Requires daily vitamin-C rich greens, unlimited dry hay, and a wide, solid-floor enclosure."
    },
    {
      id: "sp-gerbils",
      name: "Gerbils",
      category: "small-pets",
      categoryLabel: "Small Pets",
      subcategory: "Small Companions",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Curious, clean-living Mongolian gerbils that enjoy burrowing deeply in soft bedding and exploring tunnels during daytime hours.",
      price: null,
      varieties: [
        "Golden Agouti Mongolian Gerbil",
        "Black / Pied Mongolian Gerbil"
      ],
      availability: "Check Store Availability",
      featured: false,
      careNotes:
        "Best kept in same-sex pairs with deep chew-safe bedding and wooden chew blocks."
    },
    {
      id: "sp-rabbits",
      name: "Rabbits",
      category: "small-pets",
      categoryLabel: "Small Pets",
      subcategory: "Small Companions",
      image: "/assets/images/cat-small-pets.jpg",
      gallery: [
        "/assets/images/cat-small-pets.jpg",
        "/assets/images/about-store.jpg"
      ],
      description:
        "Calm, affectionate domestic rabbits raised on wholesome hay, leafy greens, and clean indoor care.",
      price: null,
      varieties: [
        "Indian / New Zealand White Rabbit",
        "Dutch Spotted Rabbit",
        "Fluffy Coat / Dwarf Rabbit"
      ],
      availability: "Available in Store",
      featured: true,
      careNotes:
        "Provide cool shaded housing, unlimited hay, fresh water bowls, and supervised daily exercise space."
    },

    /* ---------------- CAGES & ACCESSORIES ---------------- */
    {
      id: "cage-bird-1ft",
      name: "Bird Cage – 1 FT",
      category: "cages-accessories",
      categoryLabel: "Cages & Accessories",
      subcategory: "Bird Cages",
      sizeLabel: "1 FT",
      image: "/assets/images/cage-bird.jpg",
      gallery: ["/assets/images/cage-bird.jpg", "/assets/images/cat-cages.jpg"],
      description:
        "Compact 1 FT powder-coated wire bird cage with slide-out tray, feed cups, and perch — suited for travel or single small birds.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Removable bottom tray for convenient daily cleaning."
    },
    {
      id: "cage-bird-1-5ft",
      name: "Bird Cage – 1.5 FT",
      category: "cages-accessories",
      categoryLabel: "Cages & Accessories",
      subcategory: "Bird Cages",
      sizeLabel: "1.5 FT",
      image: "/assets/images/cage-bird.jpg",
      gallery: ["/assets/images/cage-bird.jpg", "/assets/images/cat-cages.jpg"],
      description:
        "1.5 FT powder-coated wire bird cage with slide-out cleaning tray, feed cups, and perches — suited for finches or budgie pairs.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: false,
      careNotes: "Supports external finch and budgie breeding boxes."
    },
    {
      id: "cage-bird-2ft",
      name: "Bird Cage – 2 FT",
      category: "cages-accessories",
      categoryLabel: "Cages & Accessories",
      subcategory: "Bird Cages",
      sizeLabel: "2 FT",
      image: "/assets/images/cage-bird.jpg",
      gallery: ["/assets/images/cage-bird.jpg", "/assets/images/cat-cages.jpg"],
      description:
        "Spacious 2 FT powder-coated wire bird cage with slide-out tray, feed cups, and perches for cockatiels, lovebirds, or conures.",
      price: null,
      varieties: [],
      availability: "Available in Store",
      featured: true,
      careNotes: "Ideal flight and breeding cage for medium companion birds."
    },
    {
      id: "cage-house",
      name: "House-Style Bird Cages",
      category: "cages-accessories",
      categoryLabel: "Cages & Accessories",
      subcategory: "Bird Cages",
      image: "/assets/images/cat-cages.jpg",
      gallery: [
        "/assets/images/cat-cages.jpg",
        "/assets/images/cage-bird.jpg"
      ],
      description:
        "Architectural gable-roof house cages offering extra vertical headroom for swings, perches, and hanging toys in living spaces.",
      price: null,
      varieties: ["Compact House Cage", "Tall Gable House Cage"],
      availability: "Available in Store",
      featured: false,
      careNotes: "Removable bottom tray makes daily lining and cleaning effortless."
    },
    {
      id: "cage-box-finches-budgies",
      name: "Breeding Box — Finches & Budgies",
      category: "cages-accessories",
      categoryLabel: "Cages & Accessories",
      subcategory: "Species Breeding Boxes",
      image: "/assets/images/cage-breeding-box.jpg",
      gallery: [
        "/assets/images/cage-breeding-box.jpg",
        "/assets/images/cat-cages.jpg"
      ],
      description:
        "Compact natural wood nest box proportioned specifically for zebra finches, society finches, and budgerigars.",
      price: null,
      varieties: ["Finch & Budgie Breeding Box"],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Features a concave floor indentation, perch dowel, and hinged inspection lid for easy nest checks."
    },
    {
      id: "cage-box-cockatiels",
      name: "Breeding Box — Cockatiels",
      category: "cages-accessories",
      categoryLabel: "Cages & Accessories",
      subcategory: "Species Breeding Boxes",
      image: "/assets/images/cage-breeding-box.jpg",
      gallery: [
        "/assets/images/cage-breeding-box.jpg",
        "/assets/images/bird-cockatiel.jpg"
      ],
      description:
        "Vertical pinewood breeding box sized to allow cockatiel pairs comfortable turning space without damaging tail feathers.",
      price: null,
      varieties: ["Cockatiel Vertical Breeding Box"],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Mount externally on a 2 ft cage to preserve interior flight space."
    },
    {
      id: "cage-box-small-conures",
      name: "Breeding Box — Small Conures",
      category: "cages-accessories",
      categoryLabel: "Cages & Accessories",
      subcategory: "Species Breeding Boxes",
      image: "/assets/images/cage-breeding-box.jpg",
      gallery: [
        "/assets/images/cage-breeding-box.jpg",
        "/assets/images/cat-cages.jpg"
      ],
      description:
        "Thicker-walled wooden nest box crafted with a chew-resistant entrance and interior ladder for Green-Cheeked and Small Conures.",
      price: null,
      varieties: ["Small Conure Breeding Box"],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Pair with clean wood shavings and avian calcium support during the breeding season."
    },
    {
      id: "cage-box-sun-conures",
      name: "Breeding Box — Sun Conures",
      category: "cages-accessories",
      categoryLabel: "Cages & Accessories",
      subcategory: "Species Breeding Boxes",
      image: "/assets/images/cage-breeding-box.jpg",
      gallery: [
        "/assets/images/cage-breeding-box.jpg",
        "/assets/images/cat-cages.jpg"
      ],
      description:
        "Heavy-duty hardwood nesting box engineered for Sun Conure pairs with secure latch hardware and ample clutch space.",
      price: null,
      varieties: ["Sun Conure Large Breeding Box"],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Inspect regularly via the side clean-out door between clutches."
    },
    {
      id: "acc-hamster-wheels",
      name: "Hamster Exercise Wheels",
      category: "cages-accessories",
      categoryLabel: "Cages & Accessories",
      subcategory: "Hamster Essentials",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Smooth, solid-track running wheels engineered to protect tiny paws and support healthy nightly exercise without loud rattling.",
      price: null,
      varieties: [
        "5.5 inch Dwarf Hamster Wheel",
        "7 inch Syrian Hamster Wheel"
      ],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Always match wheel diameter to hamster size so your pet's back stays flat while running."
    },
    {
      id: "acc-hamster-feed",
      name: "Balanced Hamster Feed",
      category: "cages-accessories",
      categoryLabel: "Cages & Accessories",
      subcategory: "Hamster Essentials",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Wholesome everyday blend of grains, seeds, oats, and extruded pellets formulated for hamsters and gerbils.",
      price: null,
      varieties: ["Daily Seed & Pellet Mix"],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Store in a cool, airtight jar and refresh uneaten fresh food daily."
    },
    {
      id: "acc-hamster-bedding",
      name: "Soft Hamster Bedding",
      category: "cages-accessories",
      categoryLabel: "Cages & Accessories",
      subcategory: "Hamster Essentials",
      hasDedicatedPhoto: false,
      image: "/assets/icons/logo.svg",
      gallery: [],
      description:
        "Low-dust, absorbent burrowing bedding that keeps hamster and gerbil enclosures dry, warm, and odour-controlled.",
      price: null,
      varieties: [
        "Kiln-Dried Wood Shavings",
        "Soft Absorbent Paper Bedding"
      ],
      availability: "Available in Store",
      featured: false,
      careNotes:
        "Layer 2–4 inches deep for natural burrowing; spot-clean damp corners every few days."
    }
  ];

  /* ==========================================================================
     3. CLEAN URL & UTILITY HELPERS
     ========================================================================== */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCategoryUrl(categoryId) {
    if (!categoryId || categoryId === "all") return "/products";
    return "/products/" + encodeURIComponent(categoryId);
  }

  function getProductUrl(productId) {
    return "/product/" + encodeURIComponent(productId);
  }

  function getRouteContext() {
    var pathname = (window.location.pathname || "/").replace(/\/+$/, "") || "/";
    var params = new URLSearchParams(window.location.search);

    if (pathname.indexOf("/product/") === 0) {
      var slug = decodeURIComponent(pathname.slice("/product/".length));
      return { page: "product", productId: slug || params.get("id") || "" };
    }
    if (pathname === "/product" || pathname === "/product.html") {
      return { page: "product", productId: params.get("id") || "" };
    }

    if (pathname.indexOf("/products/") === 0) {
      var catSlug = decodeURIComponent(pathname.slice("/products/".length));
      return {
        page: "products",
        category: catSlug || "all",
        query: params.get("q") || ""
      };
    }
    if (pathname === "/products" || pathname === "/products.html") {
      return {
        page: "products",
        category: params.get("category") || "all",
        query: params.get("q") || ""
      };
    }

    return { page: pathname, params: params };
  }

  function isValidCategory(categoryId) {
    return TP_CATEGORIES.some(function (c) {
      return c.id === categoryId;
    });
  }

  function getProductById(productId) {
    return (
      TP_PRODUCTS.find(function (p) {
        return p.id === productId;
      }) || null
    );
  }

  function getEffectivePrice(product, variety) {
    if (!product) return null;
    if (
      product.varietyPrices &&
      variety &&
      typeof product.varietyPrices[variety] === "number"
    ) {
      return product.varietyPrices[variety];
    }
    return typeof product.price === "number" && !isNaN(product.price)
      ? product.price
      : null;
  }

  function formatCurrency(amount) {
    var symbol = TP_CONFIG.currencySymbol || "₹";
    return symbol + Number(amount).toLocaleString("en-IN");
  }

  function formatPrice(product, variety) {
    var price = getEffectivePrice(product, variety);
    return price !== null ? formatCurrency(price) : "Price on Request";
  }

  /* ==========================================================================
     4. WHATSAPP CLICK-TO-CHAT BUILDER (NO API)
     ========================================================================== */
  var TP_WHATSAPP = {
    getWhatsappNumber: function () {
      return String(TP_CONFIG.whatsappNumber || "919876543210").replace(
        /[^\d]/g,
        ""
      );
    },
    formatCurrency: formatCurrency,
    buildUrl: function (message) {
      return (
        "https://wa.me/" +
        TP_WHATSAPP.getWhatsappNumber() +
        "?text=" +
        encodeURIComponent(message)
      );
    },
    buildCartMessage: function (items, customerDetails) {
      var lines = [
        "Hello " + TP_CONFIG.brandName + ",",
        "I would like to order / confirm availability for the following items:",
        ""
      ];
      var pricedTotal = 0;
      var hasAnyPrice = false;
      var hasUnpricedItem = false;

      items.forEach(function (item, idx) {
        var line = idx + 1 + ". " + item.name;
        if (item.variety) line += " (" + item.variety + ")";
        line += " — Qty: " + item.quantity;

        if (typeof item.price === "number" && !isNaN(item.price)) {
          var lineTotal = item.price * item.quantity;
          pricedTotal += lineTotal;
          hasAnyPrice = true;
          line += " — " + formatCurrency(lineTotal);
        } else {
          hasUnpricedItem = true;
          line += " — Price on Request";
        }
        lines.push(line);
      });

      lines.push("");
      if (hasAnyPrice && !hasUnpricedItem) {
        lines.push("Estimated Total: " + formatCurrency(pricedTotal));
      } else if (hasAnyPrice && hasUnpricedItem) {
        lines.push(
          "Subtotal (priced items): " +
            formatCurrency(pricedTotal) +
            " (remaining items priced on request)"
        );
      } else {
        lines.push("Please share pricing & availability for these items.");
      }

      if (customerDetails) {
        if (customerDetails.name && customerDetails.name.trim()) {
          lines.push("Customer Name: " + customerDetails.name.trim());
        }
        if (
          customerDetails.fulfillment &&
          customerDetails.fulfillment.trim()
        ) {
          lines.push("Preference: " + customerDetails.fulfillment.trim());
        }
        if (customerDetails.note && customerDetails.note.trim()) {
          lines.push("Notes: " + customerDetails.note.trim());
        }
      }

      lines.push("");
      lines.push("Thank you!");
      return lines.join("\n");
    },
    buildProductInquiryMessage: function (product, variety, quantity) {
      var lines = [
        "Hello " + TP_CONFIG.brandName + ",",
        "I would like to enquire about:",
        "• Product: " + product.name
      ];
      if (variety) lines.push("• Variety / Size: " + variety);
      if (quantity && quantity > 1) lines.push("• Quantity: " + quantity);
      var effPrice = getEffectivePrice(product, variety);
      if (effPrice !== null) {
        lines.push("• Listed Price: " + formatCurrency(effPrice));
      }
      lines.push(
        "Please let me know current availability and pricing. Thank you!"
      );
      return lines.join("\n");
    },
    buildContactMessage: function (formValues) {
      var lines = ["Hello " + TP_CONFIG.brandName + ",", "I have a store enquiry:"];
      if (formValues.name) lines.push("Name: " + formValues.name);
      if (formValues.phone) lines.push("Phone: " + formValues.phone);
      if (formValues.interest) lines.push("Category: " + formValues.interest);
      if (formValues.message) lines.push("Message: " + formValues.message);
      return lines.join("\n");
    },
    openWhatsApp: function (message) {
      var url = TP_WHATSAPP.buildUrl(message);
      window.open(url, "_blank", "noopener,noreferrer");
      return url;
    }
  };

  /* ==========================================================================
     5. SHOPPING CART & DRAWER (localStorage)
     ========================================================================== */
  var STORAGE_KEY = TP_CONFIG.cartStorageKey || "tp_pet_paradise_cart_v1";

  function loadCart() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(items) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      // Ignore storage quota errors gracefully
    }
  }

  function makeItemKey(productId, variety) {
    return productId + "::" + (variety || "Standard");
  }

  var cartState = { items: loadCart() };
  var lastFocusedEl = null;
  var toastTimer = null;

  function syncCartWithCatalogue() {
    cartState.items = cartState.items
      .map(function (item) {
        var prod = getProductById(item.productId);
        if (!prod) return item;
        return {
          key: makeItemKey(item.productId, item.variety),
          productId: item.productId,
          name: prod.name,
          categoryLabel: prod.categoryLabel,
          variety:
            item.variety || (prod.varieties && prod.varieties[0]) || "",
          image: prod.image,
          price: getEffectivePrice(prod, item.variety),
          quantity: Math.max(1, parseInt(item.quantity, 10) || 1)
        };
      })
      .filter(Boolean);
    saveCart(cartState.items);
  }

  function ensureDrawerMarkup() {
    if (document.getElementById("tp-cart-drawer")) return;

    var wrapper = document.createElement("div");
    wrapper.innerHTML = [
      '<div id="tp-cart-backdrop" class="cart-backdrop" aria-hidden="true"></div>',
      '<aside id="tp-cart-drawer" class="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="tp-cart-title" aria-hidden="true">',
      '  <div class="cart-drawer__header">',
      "    <div>",
      '      <p class="cart-drawer__eyebrow">Your Order Basket</p>',
      '      <h2 id="tp-cart-title" class="cart-drawer__title">Shopping Cart (<span id="tp-drawer-count">0</span>)</h2>',
      "    </div>",
      '    <button type="button" class="icon-btn" id="tp-cart-close" aria-label="Close shopping cart">',
      '      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
      "    </button>",
      "  </div>",
      '  <div id="tp-cart-body" class="cart-drawer__body"></div>',
      '  <div id="tp-cart-footer" class="cart-drawer__footer"></div>',
      "</aside>",
      '<div id="tp-toast" class="tp-toast" role="status" aria-live="polite"></div>'
    ].join("\n");

    document.body.appendChild(wrapper);
    document
      .getElementById("tp-cart-close")
      .addEventListener("click", closeDrawer);
    document
      .getElementById("tp-cart-backdrop")
      .addEventListener("click", closeDrawer);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeDrawer();
    });
  }

  function getCartTotalCount() {
    return cartState.items.reduce(function (sum, item) {
      return sum + item.quantity;
    }, 0);
  }

  function updateCartBadges() {
    var count = getCartTotalCount();
    document.querySelectorAll("[data-cart-count]").forEach(function (el) {
      el.textContent = String(count);
      el.classList.toggle("is-empty", count === 0);
    });
    var drawerCount = document.getElementById("tp-drawer-count");
    if (drawerCount) drawerCount.textContent = String(count);
  }

  function renderCart() {
    ensureDrawerMarkup();
    updateCartBadges();

    var bodyEl = document.getElementById("tp-cart-body");
    var footerEl = document.getElementById("tp-cart-footer");
    if (!bodyEl || !footerEl) return;

    if (cartState.items.length === 0) {
      bodyEl.innerHTML = [
        '<div class="cart-empty">',
        '  <div class="cart-empty__icon" aria-hidden="true">',
        '    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
        "  </div>",
        "  <h3>Your cart is currently empty</h3>",
        "  <p>Browse our Aquarium &amp; Fish, Birds, Small Pets, and Cages catalogue to build your order for WhatsApp confirmation.</p>",
        '  <a href="/products" class="btn btn--primary btn--sm">Explore Catalogue</a>',
        "</div>"
      ].join("");
      footerEl.innerHTML = "";
      footerEl.style.display = "none";
      return;
    }

    footerEl.style.display = "block";
    var pricedTotal = 0;
    var hasAnyPrice = false;
    var hasUnpricedItem = false;

    var listHtml = cartState.items
      .map(function (item) {
        var priceHtml = "Price on Request";
        if (typeof item.price === "number" && !isNaN(item.price)) {
          hasAnyPrice = true;
          var lineTotal = item.price * item.quantity;
          pricedTotal += lineTotal;
          priceHtml = formatCurrency(lineTotal);
        } else {
          hasUnpricedItem = true;
        }
        var itemUrl = getProductUrl(item.productId);

        return [
          '<div class="cart-item" data-item-key="' + escapeHtml(item.key) + '">',
          '  <a href="' + itemUrl + '" class="cart-item__img-wrap">',
          '    <img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name) + '" loading="lazy" />',
          "  </a>",
          '  <div class="cart-item__info">',
          '    <div class="cart-item__top">',
          "      <div>",
          '        <a href="' + itemUrl + '" class="cart-item__name">' + escapeHtml(item.name) + "</a>",
          item.variety
            ? '<p class="cart-item__variety">' + escapeHtml(item.variety) + "</p>"
            : "",
          "      </div>",
          '      <button type="button" class="cart-item__remove" data-remove-key="' + escapeHtml(item.key) + '" aria-label="Remove ' + escapeHtml(item.name) + '">Remove</button>',
          "    </div>",
          '    <div class="cart-item__bottom">',
          '      <div class="qty-control" aria-label="Quantity selector">',
          '        <button type="button" class="qty-btn" data-qty-key="' + escapeHtml(item.key) + '" data-delta="-1" aria-label="Decrease quantity">−</button>',
          '        <span class="qty-val">' + item.quantity + "</span>",
          '        <button type="button" class="qty-btn" data-qty-key="' + escapeHtml(item.key) + '" data-delta="1" aria-label="Increase quantity">+</button>',
          "      </div>",
          '      <span class="cart-item__price">' + escapeHtml(priceHtml) + "</span>",
          "    </div>",
          "  </div>",
          "</div>"
        ].join("");
      })
      .join("");

    bodyEl.innerHTML =
      '<div class="cart-items-list">' +
      listHtml +
      "</div>" +
      '<div class="cart-notes">' +
      '  <label class="cart-notes__label" for="tp-cart-customer-name">Your Name (optional for WhatsApp message)</label>' +
      '  <input type="text" id="tp-cart-customer-name" class="input-field" placeholder="e.g., Arjun Mehta" />' +
      '  <label class="cart-notes__label" for="tp-cart-fulfillment">Fulfilment Preference</label>' +
      '  <select id="tp-cart-fulfillment" class="input-field">' +
      '    <option value="In-Store Pickup">In-Store Pickup</option>' +
      '    <option value="Local Delivery Enquiry">Local Delivery Enquiry</option>' +
      "  </select>" +
      "</div>";

    var totalLabel = "Price Confirmation on WhatsApp";
    var totalValue = "On Request";
    if (hasAnyPrice && !hasUnpricedItem) {
      totalLabel = "Estimated Total";
      totalValue = formatCurrency(pricedTotal);
    } else if (hasAnyPrice && hasUnpricedItem) {
      totalLabel = "Subtotal (priced items)";
      totalValue = formatCurrency(pricedTotal) + " + Quoted";
    }

    footerEl.innerHTML = [
      '<div class="cart-summary-row">',
      "  <span>" + escapeHtml(totalLabel) + "</span>",
      "  <strong>" + escapeHtml(totalValue) + "</strong>",
      "</div>",
      '<p class="cart-summary-note">Clicking checkout opens WhatsApp with your prefilled item list so you can confirm availability &amp; pricing directly with our store.</p>',
      '<div class="cart-drawer__actions">',
      '  <button type="button" id="tp-whatsapp-checkout" class="btn btn--primary btn--full">',
      '    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
      "    Checkout via WhatsApp",
      "  </button>",
      '  <button type="button" id="tp-clear-cart" class="btn btn--ghost btn--sm btn--full">Clear Cart</button>',
      "</div>"
    ].join("");

    bodyEl.querySelectorAll("[data-qty-key]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        updateCartQuantity(
          btn.getAttribute("data-qty-key"),
          parseInt(btn.getAttribute("data-delta"), 10)
        );
      });
    });

    bodyEl.querySelectorAll("[data-remove-key]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        removeCartItem(btn.getAttribute("data-remove-key"));
      });
    });

    document
      .getElementById("tp-clear-cart")
      .addEventListener("click", function () {
        clearCart();
        showToast("Cart cleared");
      });

    document
      .getElementById("tp-whatsapp-checkout")
      .addEventListener("click", function () {
        var nameInput = document.getElementById("tp-cart-customer-name");
        var prefInput = document.getElementById("tp-cart-fulfillment");
        var msg = TP_WHATSAPP.buildCartMessage(cartState.items, {
          name: nameInput ? nameInput.value : "",
          fulfillment: prefInput ? prefInput.value : ""
        });
        TP_WHATSAPP.openWhatsApp(msg);
      });
  }

  function addCartItem(productId, variety, quantity) {
    var prod = getProductById(productId);
    if (!prod) return false;

    var chosenVariety =
      variety ||
      (prod.varieties && prod.varieties.length ? prod.varieties[0] : "");
    var qty = Math.max(1, parseInt(quantity, 10) || 1);
    var key = makeItemKey(prod.id, chosenVariety);

    var existing = cartState.items.find(function (item) {
      return item.key === key;
    });

    if (existing) {
      existing.quantity += qty;
    } else {
      cartState.items.push({
        key: key,
        productId: prod.id,
        name: prod.name,
        categoryLabel: prod.categoryLabel,
        variety: chosenVariety,
        image: prod.image,
        price: getEffectivePrice(prod, chosenVariety),
        quantity: qty
      });
    }

    saveCart(cartState.items);
    renderCart();
    showToast(
      prod.name +
        (chosenVariety ? " (" + chosenVariety + ")" : "") +
        " added to cart"
    );
    return true;
  }

  function updateCartQuantity(key, delta) {
    var idx = cartState.items.findIndex(function (item) {
      return item.key === key;
    });
    if (idx === -1) return;

    var nextQty = cartState.items[idx].quantity + delta;
    if (nextQty <= 0) {
      cartState.items.splice(idx, 1);
    } else {
      cartState.items[idx].quantity = nextQty;
    }
    saveCart(cartState.items);
    renderCart();
  }

  function removeCartItem(key) {
    cartState.items = cartState.items.filter(function (item) {
      return item.key !== key;
    });
    saveCart(cartState.items);
    renderCart();
  }

  function clearCart() {
    cartState.items = [];
    saveCart(cartState.items);
    renderCart();
  }

  function openDrawer() {
    ensureDrawerMarkup();
    renderCart();
    lastFocusedEl = document.activeElement;
    var drawer = document.getElementById("tp-cart-drawer");
    var backdrop = document.getElementById("tp-cart-backdrop");
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    var closeBtn = document.getElementById("tp-cart-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    var drawer = document.getElementById("tp-cart-drawer");
    var backdrop = document.getElementById("tp-cart-backdrop");
    if (!drawer || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function showToast(message) {
    ensureDrawerMarkup();
    var toast = document.getElementById("tp-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  var TP_CART = {
    addItem: addCartItem,
    updateQuantity: updateCartQuantity,
    removeItem: removeCartItem,
    clearCart: clearCart,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    getItems: function () {
      return cartState.items.slice();
    },
    getTotalCount: getCartTotalCount,
    showToast: showToast
  };

  /* ==========================================================================
     6. SHARED CHROME, RENDERERS & PAGE CONTROLLERS
     ========================================================================== */
  function syncActiveNavigation() {
    var route = getRouteContext();
    var pathname = (window.location.pathname || "/").replace(/\/+$/, "") || "/";

    document.querySelectorAll("[data-nav-category]").forEach(function (link) {
      link.classList.toggle(
        "is-active",
        route.page === "products" &&
          link.getAttribute("data-nav-category") === route.category
      );
    });

    document
      .querySelectorAll(".primary-nav__link, .mobile-nav-panel__link")
      .forEach(function (link) {
        if (link.hasAttribute("data-nav-category")) return;
        var href = (link.getAttribute("href") || "").replace(/\/+$/, "") || "/";
        var isMatch =
          href === pathname ||
          (href === "/products" &&
            route.page === "products" &&
            route.category === "all") ||
          (href === "/about" &&
            (pathname === "/about" || pathname === "/about.html")) ||
          (href === "/contact" &&
            (pathname === "/contact" || pathname === "/contact.html")) ||
          (href === "/" && (pathname === "/" || pathname === "/index.html"));
        link.classList.toggle("is-active", isMatch);
      });
  }

  function initChrome() {
    var annEl = document.querySelector("[data-announcement-text]");
    if (annEl && TP_CONFIG.announcementText) {
      annEl.textContent = TP_CONFIG.announcementText;
    }

    document.querySelectorAll("[data-whatsapp-direct]").forEach(function (el) {
      var msg =
        el.getAttribute("data-whatsapp-message") ||
        "Hello " +
          TP_CONFIG.brandName +
          ", I would like to enquire about pets and supplies.";
      el.setAttribute("href", TP_WHATSAPP.buildUrl(msg));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    document.querySelectorAll("[data-store-phone]").forEach(function (el) {
      el.textContent = TP_CONFIG.phoneDisplay;
    });
    document.querySelectorAll("[data-store-email]").forEach(function (el) {
      el.textContent = TP_CONFIG.email;
      if (el.tagName === "A") el.setAttribute("href", "mailto:" + TP_CONFIG.email);
    });
    document.querySelectorAll("[data-store-hours]").forEach(function (el) {
      el.textContent = TP_CONFIG.hours;
    });
    document.querySelectorAll("[data-store-location]").forEach(function (el) {
      el.textContent = TP_CONFIG.location;
    });

    var yearEl = document.getElementById("tp-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    var menuBtn = document.getElementById("tp-mobile-menu-btn");
    var mobileNav = document.getElementById("tp-mobile-nav");
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", function () {
        var expanded = menuBtn.getAttribute("aria-expanded") === "true";
        menuBtn.setAttribute("aria-expanded", String(!expanded));
        mobileNav.classList.toggle("is-open", !expanded);
      });
    }

    syncActiveNavigation();
  }

  function createProductCardHtml(product) {
    var varieties = Array.isArray(product.varieties) ? product.varieties : [];
    var defaultVariety = product.sizeLabel || varieties[0] || "";

    var infoLineHtml = "";
    if (product.sizeLabel) {
      infoLineHtml =
        '<div class="product-item__varieties"><span class="product-item__varieties-label">Size: ' +
        escapeHtml(product.sizeLabel) +
        "</span></div>";
    } else if (varieties.length > 1) {
      infoLineHtml =
        '<div class="product-item__varieties"><span class="product-item__varieties-label">' +
        varieties.length +
        " varieties available · View details</span></div>";
    } else if (varieties.length === 1) {
      infoLineHtml =
        '<div class="product-item__varieties"><span class="product-item__varieties-label">' +
        escapeHtml(varieties[0]) +
        "</span></div>";
    }

    var detailUrl = getProductUrl(product.id);
    var priceDisplay = formatPrice(product, defaultVariety);
    var hasPhoto = product.hasDedicatedPhoto !== false;

    var mediaHtml = hasPhoto
      ? [
          '<a href="' + detailUrl + '" class="product-item__media">',
          '  <img src="' +
            escapeHtml(product.image) +
            '" alt="' +
            escapeHtml(product.name) +
            '" loading="lazy" />',
          "</a>"
        ].join("")
      : [
          '<a href="' + detailUrl + '" class="product-item__plate">',
          '  <span class="product-item__plate-dept">' +
            escapeHtml(product.subcategory || product.categoryLabel) +
            "</span>",
          '  <span class="product-item__plate-title">' +
            escapeHtml(product.name) +
            "</span>",
          '  <span class="product-item__plate-meta">In-store photos via WhatsApp</span>',
          "</a>"
        ].join("");

    return [
      '<article class="product-item" data-product-id="' +
        escapeHtml(product.id) +
        '">',
      mediaHtml,
      '  <div class="product-item__content">',
      '    <div class="product-item__meta">',
      '      <span>' + escapeHtml(product.subcategory || product.categoryLabel) + "</span>",
      '      <span class="product-item__avail">' +
        escapeHtml(product.availability) +
        "</span>",
      "    </div>",
      '    <h3 class="product-item__title"><a href="' +
        detailUrl +
        '">' +
        escapeHtml(product.name) +
        "</a></h3>",
      '    <p class="product-item__desc">' +
        escapeHtml(product.description) +
        "</p>",
      infoLineHtml,
      '    <div class="product-item__footer">',
      '      <span class="product-item__price" data-card-price="' +
        escapeHtml(product.id) +
        '">' +
        escapeHtml(priceDisplay) +
        "</span>",
      '      <div class="product-item__actions">',
      '        <button type="button" class="btn btn--primary btn--sm" data-add-to-cart="' +
        escapeHtml(product.id) +
        '">Add to Cart</button>',
      '        <a href="' + detailUrl + '" class="text-link">View Details</a>',
      "      </div>",
      "    </div>",
      "  </div>",
      "</article>"
    ].join("\n");
  }

  function bindProductGridEvents(containerEl) {
    if (!containerEl) return;

    containerEl.querySelectorAll("[data-add-to-cart]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pid = btn.getAttribute("data-add-to-cart");
        var prod = getProductById(pid);
        var variety = prod ? prod.sizeLabel || (prod.varieties && prod.varieties[0]) || "" : "";
        addCartItem(pid, variety, 1);
      });
    });
  }

  /* ---------- Homepage ---------- */
  function initHomePage() {
    var catGrid = document.getElementById("tp-home-categories");
    if (catGrid) {
      catGrid.innerHTML = TP_CATEGORIES.map(function (cat) {
        var url = getCategoryUrl(cat.id);
        return [
          '<a href="' + url + '" class="cat-card">',
          '  <div class="cat-card__media">',
          '    <img src="' + escapeHtml(cat.image) + '" alt="' + escapeHtml(cat.name) + '" loading="lazy" />',
          "  </div>",
          '  <div class="cat-card__body">',
          '    <h3 class="cat-card__title">' + escapeHtml(cat.name) + "</h3>",
          '    <p class="cat-card__desc">' + escapeHtml(cat.tagline) + "</p>",
          '    <span class="btn btn--olive btn--sm">Explore</span>',
          "  </div>",
          "</a>"
        ].join("\n");
      }).join("\n");
    }

    var featGrid = document.getElementById("tp-featured-products");
    if (featGrid) {
      var featured = TP_PRODUCTS.filter(function (p) {
        return p.featured;
      }).slice(0, 8);
      featGrid.innerHTML = featured
        .map(function (p) {
          return createProductCardHtml(p);
        })
        .join("\n");
      bindProductGridEvents(featGrid);
    }

    if (TP_CONFIG.promoBanner) {
      var promo = TP_CONFIG.promoBanner;
      var pEye = document.getElementById("tp-promo-eyebrow");
      var pTitle = document.getElementById("tp-promo-title");
      var pText = document.getElementById("tp-promo-text");
      var pCta = document.getElementById("tp-promo-cta");
      if (pEye && promo.eyebrow) pEye.textContent = promo.eyebrow;
      if (pTitle && promo.title) pTitle.textContent = promo.title;
      if (pText && promo.text) pText.textContent = promo.text;
      if (pCta && promo.ctaLabel) {
        pCta.textContent = promo.ctaLabel;
        if (promo.ctaUrl) pCta.setAttribute("href", promo.ctaUrl);
      }
    }
  }

  /* ---------- Catalogue / Products Page ---------- */
  function initProductsPage() {
    var gridEl = document.getElementById("tp-catalogue-grid");
    if (!gridEl) return;

    var initialRoute = getRouteContext();
    var state = {
      category:
        initialRoute.category && isValidCategory(initialRoute.category)
          ? initialRoute.category
          : "all",
      query: initialRoute.query || ""
    };

    var searchInput = document.getElementById("tp-search-input");
    var clearSearchBtn = document.getElementById("tp-clear-filters");
    var tabsContainer = document.getElementById("tp-category-tabs");
    var titleEl = document.getElementById("tp-catalogue-title");
    var subtitleEl = document.getElementById("tp-catalogue-subtitle");
    var breadcrumbEl = document.getElementById("tp-breadcrumb-current");
    var resultCountEl = document.getElementById("tp-result-count");

    if (searchInput && state.query) searchInput.value = state.query;

    function updateHeaderMeta() {
      var activeCat = TP_CATEGORIES.find(function (c) {
        return c.id === state.category;
      });
      if (activeCat) {
        document.title = activeCat.name + " | " + TP_CONFIG.brandName;
        if (titleEl) titleEl.textContent = activeCat.name;
        if (subtitleEl) subtitleEl.textContent = activeCat.tagline;
        if (breadcrumbEl) breadcrumbEl.textContent = activeCat.name;
      } else {
        document.title = "All Products | " + TP_CONFIG.brandName;
        if (titleEl) titleEl.textContent = "Complete Pet & Aquatics Catalogue";
        if (subtitleEl) {
          subtitleEl.textContent =
            "Explore aquarium fish, dry fish food, tanks, bowls, lighting, filtration, birds, small pets, cages, and accessories.";
        }
        if (breadcrumbEl) breadcrumbEl.textContent = "All Products";
      }
    }

    function buildCleanCatalogueUrl() {
      var base = getCategoryUrl(state.category);
      var q = state.query.trim();
      return q ? base + "?q=" + encodeURIComponent(q) : base;
    }

    function syncUrl(usePush) {
      var nextUrl = buildCleanCatalogueUrl();
      if (nextUrl === window.location.pathname + window.location.search) return;
      if (usePush) {
        window.history.pushState(
          { category: state.category, query: state.query },
          "",
          nextUrl
        );
      } else {
        window.history.replaceState(
          { category: state.category, query: state.query },
          "",
          nextUrl
        );
      }
      syncActiveNavigation();
    }

    function renderCatalogue() {
      updateHeaderMeta();

      if (tabsContainer) {
        tabsContainer
          .querySelectorAll("[data-filter-cat]")
          .forEach(function (tab) {
            tab.classList.toggle(
              "is-active",
              tab.getAttribute("data-filter-cat") === state.category
            );
          });
      }

      // Consistent welcoming grid layout
      gridEl.className = "product-grid";

      var q = state.query.trim().toLowerCase();
      var filtered = TP_PRODUCTS.filter(function (p) {
        if (state.category !== "all" && p.category !== state.category) {
          return false;
        }
        if (!q) return true;

        var haystack = [
          p.name,
          p.categoryLabel,
          p.subcategory,
          p.description,
          p.careNotes
        ]
          .concat(Array.isArray(p.varieties) ? p.varieties : [])
          .join(" ")
          .toLowerCase();

        return haystack.indexOf(q) !== -1;
      });

      if (resultCountEl) {
        resultCountEl.textContent =
          "Showing " +
          filtered.length +
          (filtered.length === 1 ? " product" : " products");
      }

      if (filtered.length === 0) {
        gridEl.innerHTML = [
          '<div class="empty-state" style="grid-column: 1 / -1;">',
          "  <h3>No matching items found</h3>",
          "  <p>Try clearing your search term or switching back to All Categories.</p>",
          '  <button type="button" class="btn btn--primary btn--sm" id="tp-empty-reset">Reset Filters</button>',
          "</div>"
        ].join("\n");
        var resetBtn = document.getElementById("tp-empty-reset");
        if (resetBtn) {
          resetBtn.addEventListener("click", function () {
            state.category = "all";
            state.query = "";
            if (searchInput) searchInput.value = "";
            syncUrl(true);
            renderCatalogue();
          });
        }
        return;
      }

      gridEl.innerHTML = filtered
        .map(function (p) {
          return createProductCardHtml(p, state.query.trim());
        })
        .join("\n");
      bindProductGridEvents(gridEl);
    }

    if (tabsContainer) {
      tabsContainer
        .querySelectorAll("[data-filter-cat]")
        .forEach(function (tab) {
          tab.addEventListener("click", function () {
            state.category = tab.getAttribute("data-filter-cat");
            syncUrl(true);
            renderCatalogue();
          });
        });
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.query = searchInput.value;
        syncUrl(false);
        renderCatalogue();
      });
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener("click", function () {
        state.category = "all";
        state.query = "";
        if (searchInput) searchInput.value = "";
        syncUrl(true);
        renderCatalogue();
      });
    }

    window.addEventListener("popstate", function () {
      var ctx = getRouteContext();
      if (ctx.page !== "products") return;
      state.category =
        ctx.category && isValidCategory(ctx.category) ? ctx.category : "all";
      state.query = ctx.query || "";
      if (searchInput) searchInput.value = state.query;
      syncActiveNavigation();
      renderCatalogue();
    });

    renderCatalogue();
  }

  /* ---------- Product Details Page (/product/<slug>) ---------- */
  function initProductDetailsPage() {
    var root = document.getElementById("tp-product-detail-root");
    if (!root) return;

    var route = getRouteContext();
    var product = getProductById(route.productId);

    if (!product) {
      document.title = "Product Not Found | " + TP_CONFIG.brandName;
      root.innerHTML = [
        '<div class="empty-state">',
        "  <h2>Product not found</h2>",
        "  <p>The item you requested may have moved or the link is incomplete.</p>",
        '  <a href="/products" class="btn btn--primary">Return to Catalogue</a>',
        "</div>"
      ].join("\n");
      return;
    }

    document.title = product.name + " | " + TP_CONFIG.brandName;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", product.description);

    var breadcrumbCat = document.getElementById("tp-detail-cat-link");
    var breadcrumbName = document.getElementById("tp-detail-name-crumb");
    if (breadcrumbCat) {
      breadcrumbCat.textContent = product.categoryLabel;
      breadcrumbCat.setAttribute("href", getCategoryUrl(product.category));
    }
    if (breadcrumbName) breadcrumbName.textContent = product.name;

    var hasPhoto = product.hasDedicatedPhoto !== false;
    var galleryImages =
      hasPhoto && Array.isArray(product.gallery) && product.gallery.length
        ? product.gallery
        : hasPhoto
        ? [product.image]
        : [];

    var varieties = Array.isArray(product.varieties) ? product.varieties : [];
    var selectedVariety = varieties[0] || "";
    var quantity = 1;

    var galleryBlockHtml = hasPhoto
      ? [
          '<div class="detail-gallery">',
          '  <div class="gallery-main">',
          '    <img id="tp-gallery-main-img" src="' +
            escapeHtml(galleryImages[0]) +
            '" alt="' +
            escapeHtml(product.name) +
            '" />',
          "  </div>",
          galleryImages.length > 1
            ? '<div class="gallery-thumbs">' +
              galleryImages
                .map(function (imgSrc, i) {
                  return (
                    '<button type="button" class="gallery-thumb ' +
                    (i === 0 ? "is-active" : "") +
                    '" data-gallery-src="' +
                    escapeHtml(imgSrc) +
                    '" aria-label="View image ' +
                    (i + 1) +
                    '">' +
                    '<img src="' +
                    escapeHtml(imgSrc) +
                    '" alt="' +
                    escapeHtml(product.name) +
                    " view " +
                    (i + 1) +
                    '" />' +
                    "</button>"
                  );
                })
                .join("") +
              "</div>"
            : "",
          "</div>"
        ].join("\n")
      : [
          '<div class="detail-gallery">',
          '  <div class="gallery-plate">',
          '    <span class="eyebrow">' +
            escapeHtml(product.categoryLabel + " · " + product.subcategory) +
            "</span>",
          '    <p class="gallery-plate__title">' + escapeHtml(product.name) + "</p>",
          '    <p class="gallery-plate__note">Ask our team on WhatsApp for live in-store photos and current pack sizes before pickup.</p>',
          "  </div>",
          "</div>"
        ].join("\n");

    var varietiesHtml = varieties.length
      ? [
          '<div class="variety-picker">',
          '  <span class="variety-picker__label">Available Varieties (' +
            varieties.length +
            '): <strong id="tp-selected-variety-text">' +
            escapeHtml(selectedVariety) +
            "</strong></span>",
          '  <div class="variety-chips" id="tp-variety-chips">',
          varieties
            .map(function (v, idx) {
              return (
                '<button type="button" class="variety-chip ' +
                (idx === 0 ? "is-selected" : "") +
                '" data-variety="' +
                escapeHtml(v) +
                '">' +
                escapeHtml(v) +
                "</button>"
              );
            })
            .join(""),
          "  </div>",
          "</div>"
        ].join("\n")
      : "";

    root.innerHTML = [
      '<div class="detail-grid">',
      galleryBlockHtml,
      '  <div class="detail-info">',
      '    <p class="detail-info__category">' +
        escapeHtml(product.categoryLabel + " · " + product.subcategory) +
        "</p>",
      '    <h1 class="detail-info__title">' + escapeHtml(product.name) + "</h1>",
      '    <div class="detail-info__price-bar">',
      '      <span class="detail-info__price" id="tp-detail-price">' +
        escapeHtml(formatPrice(product, selectedVariety)) +
        "</span>",
      '      <span class="detail-info__avail">' +
        escapeHtml(product.availability) +
        "</span>",
      "    </div>",
      '    <p class="detail-info__desc">' +
        escapeHtml(product.description) +
        "</p>",
      varietiesHtml,
      '    <div class="detail-purchase-row">',
      '      <div class="qty-control" aria-label="Product quantity">',
      '        <button type="button" class="qty-btn" id="tp-detail-qty-dec" aria-label="Decrease quantity">−</button>',
      '        <span class="qty-val" id="tp-detail-qty-val">1</span>',
      '        <button type="button" class="qty-btn" id="tp-detail-qty-inc" aria-label="Increase quantity">+</button>',
      "      </div>",
      '      <button type="button" class="btn btn--primary" id="tp-detail-add-cart">Add to Cart</button>',
      '      <button type="button" class="btn btn--secondary" id="tp-detail-wa-enquire">Enquire on WhatsApp</button>',
      "    </div>",
      '    <div class="detail-care-box">',
      "      <h3>Care &amp; Sizing Notes</h3>",
      "      <p>" +
        escapeHtml(
          product.careNotes ||
            "Ask our in-store team for habitat, water parameters, and feeding guidance."
        ) +
        "</p>",
      "    </div>",
      "  </div>",
      "</div>"
    ].join("\n");

    var mainImg = document.getElementById("tp-gallery-main-img");
    root.querySelectorAll(".gallery-thumb").forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        var src = thumb.getAttribute("data-gallery-src");
        if (mainImg && src) mainImg.src = src;
        root.querySelectorAll(".gallery-thumb").forEach(function (t) {
          t.classList.remove("is-active");
        });
        thumb.classList.add("is-active");
      });
    });

    var selectedTextEl = document.getElementById("tp-selected-variety-text");
    var priceEl = document.getElementById("tp-detail-price");
    root.querySelectorAll(".variety-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        selectedVariety = chip.getAttribute("data-variety") || "";
        root.querySelectorAll(".variety-chip").forEach(function (c) {
          c.classList.remove("is-selected");
        });
        chip.classList.add("is-selected");
        if (selectedTextEl) selectedTextEl.textContent = selectedVariety;
        if (priceEl) priceEl.textContent = formatPrice(product, selectedVariety);
      });
    });

    var qtyValEl = document.getElementById("tp-detail-qty-val");
    document
      .getElementById("tp-detail-qty-dec")
      .addEventListener("click", function () {
        if (quantity > 1) {
          quantity -= 1;
          qtyValEl.textContent = String(quantity);
        }
      });
    document
      .getElementById("tp-detail-qty-inc")
      .addEventListener("click", function () {
        quantity += 1;
        qtyValEl.textContent = String(quantity);
      });

    document
      .getElementById("tp-detail-add-cart")
      .addEventListener("click", function () {
        addCartItem(product.id, selectedVariety, quantity);
      });

    document
      .getElementById("tp-detail-wa-enquire")
      .addEventListener("click", function () {
        var msg = TP_WHATSAPP.buildProductInquiryMessage(
          product,
          selectedVariety,
          quantity
        );
        TP_WHATSAPP.openWhatsApp(msg);
      });

    var relatedGrid = document.getElementById("tp-related-products");
    if (relatedGrid) {
      var related = TP_PRODUCTS.filter(function (p) {
        return p.category === product.category && p.id !== product.id;
      }).slice(0, 4);
      relatedGrid.innerHTML = related
        .map(function (p) {
          return createProductCardHtml(p, "");
        })
        .join("\n");
      bindProductGridEvents(relatedGrid);
    }
  }

  /* ---------- Contact Page ---------- */
  function initContactPage() {
    var form = document.getElementById("tp-contact-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (document.getElementById("contact-name").value || "").trim();
      var phone = (document.getElementById("contact-phone").value || "").trim();
      var interest = document.getElementById("contact-interest").value;
      var message = (
        document.getElementById("contact-message").value || ""
      ).trim();

      if (!name || !message) {
        showToast("Please enter your name and enquiry message.");
        return;
      }

      var formatted = TP_WHATSAPP.buildContactMessage({
        name: name,
        phone: phone,
        interest: interest,
        message: message
      });
      TP_WHATSAPP.openWhatsApp(formatted);
    });
  }

  function initScrollReveal() {
    var targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("is-revealed");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Bootstrap ---------- */
  window.TP_CONFIG = TP_CONFIG;
  window.TP_CATEGORIES = TP_CATEGORIES;
  window.TP_PRODUCTS = TP_PRODUCTS;
  window.TP_WHATSAPP = TP_WHATSAPP;
  window.TP_CART = TP_CART;

  document.addEventListener("DOMContentLoaded", function () {
    initChrome();
    syncCartWithCatalogue();
    ensureDrawerMarkup();
    renderCart();

    document.querySelectorAll("[data-open-cart]").forEach(function (trigger) {
      trigger.addEventListener("click", function (e) {
        e.preventDefault();
        openDrawer();
      });
    });

    initHomePage();
    initProductsPage();
    initProductDetailsPage();
    initContactPage();
    initScrollReveal();
  });
})();
