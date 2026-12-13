/**
 * Centralized Content & Brand Configuration
 * -----------------------------------------
 * Edit any business detail, contact number, service offering, gallery item,
 * testimonial, or FAQ below to tailor the website for your client.
 */

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface CreationCategory {
  id: string;
  title: string;
  shortDesc: string;
  turnaround: string;
  image: string;
  imagePosition?: string;
  alt: string;
}

export interface GalleryWork {
  id: string;
  title: string;
  category:
    | 'Oil Painting'
    | 'Charcoal Sketching'
    | 'Pencil Color'
    | 'Water Colour'
    | 'Rangoli';
  serviceId: string;
  medium: string;
  dimensions: string;
  year: string;
  description: string;
  image: string;
  alt: string;
}

export interface ValuePillar {
  id: string;
  icon: 'feather' | 'gem' | 'clock' | 'heart';
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  initials: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface YouTubeReel {
  id: string;
  title: string;
  format: string;
  medium: string;
  href: string;
  videoId?: string;
  thumbnail: string;
  alt: string;
}

export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}

export const SITE_IMAGES = {
  heroFlatlay: assetUrl('src/assets/images/hero_studio_flatlay_1796718757807.jpg'),
  aboutKeepsake: assetUrl('src/assets/images/regenerated_image_1796885607392.png'),
  graphiteStudy: assetUrl('src/assets/images/creation_graphite_study_1796718757462.jpg'),
  botanicalVessel: assetUrl('src/assets/images/regenerated_image_1796886178147.png'),
  nocturneCanvas: assetUrl('src/assets/images/creation_nocturne_canvas_1796718760401.jpg'),
  heirloomJournal: assetUrl('src/assets/images/creation_heirloom_journal_1796718761292.jpg'),
  colorPencilArt: assetUrl('src/assets/images/regenerated_image_1796735263365.png'),
  watercolorArt: assetUrl('src/assets/images/gallery_watercolor_art_1796732637415.jpg'),
  rangoliArt: assetUrl('src/assets/images/regenerated_image_1796890396251.png'),
  charcoalWoman: assetUrl('src/assets/images/regenerated_image_1796735773461.png'),
  charcoalChild: assetUrl('src/assets/images/gallery_charcoal_child_1796732992346.jpg'),
  charcoalCouple: assetUrl('src/assets/images/charcoal_portrait_couple_1796733216516.jpg'),
  charcoalMother: assetUrl('src/assets/images/regenerated_image_1796884929494.png'),
  charcoalShiva: assetUrl('src/assets/images/regenerated_image_1796884934538.png'),
  charcoalFather: assetUrl('src/assets/images/regenerated_image_1796884938852.png'),
  charcoalDancer: assetUrl('src/assets/images/regenerated_image_1796884943843.png'),
  charcoalKrishna: assetUrl('src/assets/images/regenerated_image_1796884948445.png'),
  charcoalFamily: assetUrl('src/assets/images/regenerated_image_1796885298449.png'),
  rangoliGanesh: assetUrl('src/assets/images/regenerated_image_1796890401609.png'),
  rangoliSanskarBharti: assetUrl('src/assets/images/regenerated_image_1796890406574.png'),
  rangoliRadhaKrishna: assetUrl('src/assets/images/regenerated_image_1796890411769.png'),
  rangoliDiwaliDiya: assetUrl('src/assets/images/regenerated_image_1796890417253.png'),
  rangoliKalashWedding: assetUrl('src/assets/images/regenerated_image_1796890422325.png'),
  rangoliShiva: assetUrl('src/assets/images/regenerated_image_1796890426367.png'),
  rangoliNew8: assetUrl('src/assets/images/regenerated_image_1796900002056.png'),
  charcoalChildFence: assetUrl('src/assets/images/regenerated_image_1796899853132.png'),
  ytThumbCharcoal: assetUrl('src/assets/images/regenerated_image_1796965933755.jpg'),
  ytThumbOil: assetUrl('src/assets/images/regenerated_image_1796966326234.jpg'),
} as const;

export const SITE_CONFIG = {
  brand: {
    name: 'Celestine',
    monogramLetter: 'C',
    subtitle: 'Fine Handcrafted Art & Bespoke Creations',
    tagline: 'Where quiet craft becomes lasting keepsake',
    shortBlurb:
      'An independent fine art studio crafting museum-grade graphite studies, sculpted vessels, nocturne canvases, and linen-bound heirlooms.',
    foundedYear: 2019,
  },

  /**
   * Sample client contact details — replace with live business details before launch.
   */
  contact: {
    phoneDisplay: '+91 93282 21630',
    phoneHref: 'tel:+919328221630',
    whatsappDisplay: '+91 93282 21630',
    whatsappNumber: '919328221630',
    whatsappPrefill:
      "Hello Ravi Art's, I would love to inquire about a custom artwork.",
    email: 'raarts179@gmail.com',
    location: 'Morbi, Gujarat ( India )',
    shippingNote: 'Private Studio · Worldwide Archival Shipping',
    hours: 'Mon – Sat · 10:00 AM – 6:00 PM PST',
  },

  social: [
    { name: 'Instagram', href: 'https://www.instagram.com/ra.arts_179?dmpr=aHlua2hmOXgxc3d6&utm_source=qr', handle: '@ra.arts_179' },
    { name: 'YouTube', href: 'https://youtube.com/@ra.arts_179?si=bGZYGR6gU4bNMMhE', handle: '@ra.arts_179' },
    { name: 'WhatsApp', href: 'https://wa.me/919328221630', handle: 'Direct Studio Chat' },
    { name: 'Facebook', href: 'https://www.facebook.com/share/19zMMZHUBT/?mibextid=wwXIfr', handle: "Ravi Bavarva Art's" },
  ],

  navigation: [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Creations', href: '#creations', id: 'creations' },
    { label: 'Gallery', href: '#gallery', id: 'gallery' },
    { label: 'YouTube', href: '#youtube', id: 'youtube' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ] as NavItem[],

  hero: {
    eyebrow: 'Welcome to',
    primaryCta: 'Explore Our Creations',
    primaryCtaHref: '#gallery',
    imageAlt:
      'Overhead studio flat-lay of an open cotton sketchbook with a hand-drawn graphite silk and olive branch study, charcoal pencils, and dried ivory florals on dark linen.',
  },

  about: {
    heading: 'About Us',
    paragraphs: [
      'Hi Guys, My name is Ravi Bavarva and I am working as a Professional artist from last Ten years. So basically I worked in different mediums like Oil Colour, Colour pencil and all.',
    ],
    stats: [
      { value: 640, suffix: '+', label: 'Commissioned Works' },
      { value: 100, suffix: '%', label: 'Hand-Finished' },
      { value: 12, prefix: '< ', suffix: 'h', label: 'Studio Response' },
    ],
    ctaLabel: 'Commission a Piece',
    ctaHref: '#contact',
    imageAlt:
      'Matte obsidian ceramic vessel and hand-bound charcoal linen journal arranged on dark veined marble with delicate dried ivory florals.',
  },

  creations: {
    heading: 'Our Creations',
    subtitle:
      'Five signature disciplines crafted to order with museum-grade materials and quiet editorial restraint.',
    items: [
      {
        id: 'Charcoal Sketching',
        title: 'Charcoal Sketching',
        shortDesc: 'Botanical & silhouette drawings on deckle-edge cotton',
        turnaround: '7–10 days',
        image: SITE_IMAGES.graphiteStudy,
        alt: 'Intricate graphite and charcoal magnolia botanical drawing on heavy warm ivory deckle-edge cotton paper.',
      },
      {
        id: 'Oil & Acrylic Painting',
        title: 'Oil & Acrylic Painting',
        shortDesc: 'Sculpted plaster relief on hand-finished apothecary glass',
        turnaround: '10–14 days',
        image: SITE_IMAGES.botanicalVessel,
        alt: 'Hand-sculpted dark glass apothecary vessel adorned with ivory botanical plaster relief beside dried eucalyptus.',
      },
      {
        id: 'Nocturne Canvas',
        title: 'Nocturne Canvas',
        shortDesc: 'Textured monochrome impasto moonlit landscapes',
        turnaround: '14–21 days',
        image: SITE_IMAGES.nocturneCanvas,
        alt: 'Framed monochrome palette-knife canvas painting of an ancient willow silhouetted beneath a mist-veiled moon.',
      },
      {
        id: 'Heirloom Journals',
        title: 'Heirloom Journals',
        shortDesc: 'Hand-sewn charcoal linen volumes with pressed botanicals',
        turnaround: '5–8 days',
        image: SITE_IMAGES.heirloomJournal,
        alt: 'Hand-bound charcoal linen keepsake journal tied with natural twine, matte black wax seal, and pressed ivory fern.',
      },
      {
        id: 'Bespoke Commissions',
        title: 'Bespoke Commissions',
        shortDesc: 'One-of-a-kind ceremonial gifts & collector suites',
        turnaround: 'Custom schedule',
        image: SITE_IMAGES.aboutKeepsake,
        imagePosition: 'object-left',
        alt: 'Bespoke matte black ceramic keepsake vessel and linen studio edition styled on dark marble with dried florals.',
      },
    ] as CreationCategory[],
  },

  gallery: {
    heading: 'Art styles we work in',
    subtitle:
      'A curated look inside recent private commissions and small-batch studio editions.',
    categories: [
      'All Works',
      'Oil Painting',
      'Charcoal Sketching',
      'Pencil Color',
      'Water Colour',
      'Rangoli',
    ] as const,
    works: [
      {
        id: 'work-radha-krishna',
        title: 'Radha Krishna Divine Oil Painting',
        category: 'Oil Painting',
        serviceId: 'Oil Painting',
        medium: 'Fine Oil Colours on Stretched Canvas',
        dimensions: '58.42 x 119.38 cm',
        year: '2024',
        description:
          'Rich layered oil painting capturing serene moonlit devotion in luminous blues, warm golden highlights, and finely detailed brushwork.',
        image: SITE_IMAGES.graphiteStudy,
        alt: 'Radha Krishna Divine Oil Painting framed on a gallery wall by Ravi Arts.',
      },
      {
        id: 'work-charcoal-elder',
        title: 'Soulful Elder Charcoal Portrait',
        category: 'Charcoal Sketching',
        serviceId: 'Charcoal Sketching',
        medium: 'Compressed Charcoal & Graphite on Cotton Paper',
        dimensions: '29.7 x 42.0 cm',
        year: '2025',
        description:
          'Hyper-realistic hand-drawn charcoal portrait highlighting intricate textures, expressive eyes, and deep chiaroscuro shading.',
        image: SITE_IMAGES.nocturneCanvas,
        alt: 'Framed hyper-realistic charcoal portrait drawing of an elderly man by Ravi Arts.',
      },
      {
        id: 'work-charcoal-radha-krishna',
        title: 'Radha Krishna Devotional Charcoal Drawing',
        category: 'Charcoal Sketching',
        serviceId: 'Charcoal Sketching',
        medium: 'Fine Charcoal & Graphite on 300gsm Cotton Paper',
        dimensions: '29.7 x 42.0 cm',
        year: '2019',
        description:
          'Poetic hand-drawn devotional charcoal artwork depicting Lord Krishna lovingly resting beneath Radha’s ornamented lotus foot, rendered with delicate jewelry detail and smoky tonal shading.',
        image: SITE_IMAGES.charcoalWoman,
        alt: 'Framed fine charcoal devotional artwork of Radha Krishna by Ravi Arts.',
      },
      {
        id: 'work-charcoal-child',
        title: 'Radiant Childhood Charcoal Sketch',
        category: 'Charcoal Sketching',
        serviceId: 'Charcoal Sketching',
        medium: 'Soft Charcoal & Fine Graphite on Textured Cotton Paper',
        dimensions: '29.7 x 42.0 cm',
        year: '2019',
        description:
          'Delicate keepsake charcoal portrait celebrating natural joy, soft tonal shading, and fine lifelike hair and facial detail.',
        image: SITE_IMAGES.charcoalChild,
        alt: 'Framed fine charcoal portrait drawing of a smiling young child on textured cotton paper.',
      },
      {
        id: 'work-charcoal-couple',
        title: 'Pushpa Charcoal',
        category: 'Charcoal Sketching',
        serviceId: 'Charcoal Sketching',
        medium: 'Compressed Charcoal & Graphite on 300gsm Cotton Paper',
        dimensions: '29.7 x 42.0 cm',
        year: '2021',
        description:
          'Bold hyper-realistic charcoal portrait capturing intense expression, rugged beard texture, and dramatic light-and-shadow depth on heavyweight cotton paper.',
        image: SITE_IMAGES.charcoalCouple,
        alt: 'Framed hyper-realistic Pushpa charcoal portrait drawing by Ravi Arts.',
      },
      {
        id: 'work-charcoal-groom-festive',
        title: 'Festive Traditional Gentleman Charcoal',
        category: 'Charcoal Sketching',
        serviceId: 'Charcoal Sketching',
        medium: 'Compressed Charcoal & Graphite on 300gsm Cotton Paper',
        dimensions: '29.7 x 42.0 cm',
        year: '2022',
        description:
          'Custom wedding celebration charcoal portrait featuring finely shaded floral brocade jacket patterns and expressive lifelike features against a velvety dark ground.',
        image: SITE_IMAGES.charcoalMother,
        alt: 'Framed charcoal portrait drawing of a smiling gentleman in a traditional embroidered jacket by Ravi Arts.',
      },
      {
        id: 'work-charcoal-young-woman',
        title: 'Expressive Young Woman Charcoal Portrait',
        category: 'Charcoal Sketching',
        serviceId: 'Charcoal Sketching',
        medium: 'Fine Charcoal & Graphite on Heavy Cotton Paper',
        dimensions: '29.7 x 42.0 cm',
        year: '2021',
        description:
          'Hand-drawn black-and-white charcoal portrait capturing bright expressive eyes behind glasses, delicate hair flow, and deep chiaroscuro contrast.',
        image: SITE_IMAGES.charcoalShiva,
        alt: 'Framed charcoal portrait drawing of a young woman wearing glasses by Ravi Arts.',
      },
      {
        id: 'work-charcoal-bearded-smile',
        title: 'Warm Smiling Gentleman Charcoal Sketch',
        category: 'Charcoal Sketching',
        serviceId: 'Charcoal Sketching',
        medium: 'Fine Graphite & Charcoal on Archival Paper',
        dimensions: '29.7 x 42.0 cm',
        year: '2021',
        description:
          'Lifelike hand-rendered portrait highlighting realistic beard texture, joyful expression, and soft natural shading.',
        image: SITE_IMAGES.charcoalFather,
        alt: 'Framed charcoal and graphite portrait drawing of a warmly smiling bearded man by Ravi Arts.',
      },
      {
        id: 'work-charcoal-baby-girl',
        title: 'Innocent Dimple Baby Girl Charcoal Portrait',
        category: 'Charcoal Sketching',
        serviceId: 'Charcoal Sketching',
        medium: 'Soft Charcoal & Graphite on Cotton Paper',
        dimensions: '29.7 x 42.0 cm',
        year: '2021',
        description:
          'Heartwarming childhood keepsake charcoal portrait capturing sparkling wide eyes, playful expression, and delicate dress embroidery.',
        image: SITE_IMAGES.charcoalDancer,
        alt: 'Framed charcoal portrait drawing of an adorable young girl pointing to her cheek by Ravi Arts.',
      },
      {
        id: 'work-charcoal-smiling-toddler',
        title: 'Joyful Baby Boy Charcoal Portrait',
        category: 'Charcoal Sketching',
        serviceId: 'Charcoal Sketching',
        medium: 'Fine Charcoal & Graphite on Textured Cotton Paper',
        dimensions: '29.7 x 42.0 cm',
        year: '2022',
        description:
          'Bespoke baby portrait crafted with gentle tonal transitions, bright expressive eyes, and tender hand-shaded detail.',
        image: SITE_IMAGES.charcoalKrishna,
        alt: 'Framed fine charcoal portrait drawing of a joyfully smiling toddler boy by Ravi Arts.',
      },
      {
        id: 'work-charcoal-sweet-child',
        title: 'Sweet Little Smile Charcoal Portrait',
        category: 'Charcoal Sketching',
        serviceId: 'Charcoal Sketching',
        medium: 'Fine Charcoal & Graphite on Deckle-Edge Cotton Paper',
        dimensions: '29.7 x 42.0 cm',
        year: '2021',
        description:
          'Tender hand-drawn charcoal portrait of a smiling young child in a plaid vest, capturing bright eyes, soft skin shading, and fine clothing detail.',
        image: SITE_IMAGES.charcoalFamily,
        alt: 'Framed fine charcoal portrait drawing of a sweet smiling young child resting their hand near their chin by Ravi Arts.',
      },
      {
        id: 'work-charcoal-new-11',
        title: 'Hope Behind the Wire Charcoal Portrait',
        category: 'Charcoal Sketching',
        serviceId: 'Charcoal Sketching',
        medium: 'Fine Charcoal & Graphite on 300gsm Cotton Paper',
        dimensions: '29.7 x 42.0 cm',
        year: '2021',
        description:
          'Deeply emotive hyper-realistic charcoal drawing of a young child gazing intently through a chain-link fence with hands pressed against the wire, rendered in velvety blacks and lifelike textures.',
        image: SITE_IMAGES.charcoalChildFence,
        alt: 'Framed hyper-realistic charcoal portrait drawing of a child peering through a wire fence, signed Ravi Art.',
      },
      {
        id: 'work-couple-oil',
        title: 'Timeless Couple Oil Portrait',
        category: 'Oil Painting',
        serviceId: 'Oil Painting',
        medium: 'Oil Colours on Archival Canvas',
        dimensions: '18 × 24 in',
        year: '2026',
        description:
          'Bespoke family oil portrait painted by hand with warm skin tones, traditional silk fabric detailing, and lifelike expression.',
        image: SITE_IMAGES.heroFlatlay,
        alt: 'Custom couple oil portrait painting in a wooden frame by Ravi Arts.',
      },
      {
        id: 'work-hanuman-pencil',
        title: 'Shree Hanuman Divine Color Pencil Portrait',
        category: 'Pencil Color',
        serviceId: 'Pencil Color',
        medium: 'Artist-Grade Colored Pencils on Archival Black Paper',
        dimensions: '50 x 70 cm',
        year: '2025',
        description:
          'Luminous devotional colored pencil portrait of Lord Hanuman rendered in rich saffron, molten gold, and cool shadow tones on deep black archival paper.',
        image: SITE_IMAGES.colorPencilArt,
        alt: 'Framed devotional colored pencil portrait of Lord Hanuman on black paper by Ravi Arts.',
      },
      {
        id: 'work-lotus-watercolor',
        title: 'Twilight Lotus Temple Wash',
        category: 'Water Colour',
        serviceId: 'Water Colour',
        medium: 'Transparent Watercolor on 100% Cotton Paper',
        dimensions: '42.0 x 59.4 cm',
        year: '2026',
        description:
          'Atmospheric wet-on-wet watercolor composition balancing luminous lotus petals against soft indigo reflections.',
        image: SITE_IMAGES.watercolorArt,
        alt: 'Framed hand-painted watercolor artwork of lotus blossoms and serene temple reflections.',
      },
      {
        id: 'work-peacock-rangoli',
        title: 'Jai Shree Ram & Hanuman Temple Rangoli',
        category: 'Rangoli',
        serviceId: 'Rangoli',
        medium: 'Hand-Sifted Mineral Rangoli Powders, Marigolds & Brass Diyas',
        dimensions: '5 x 8 ft',
        year: '2022',
        description:
          'Grand temple-hall devotional floor rangoli depicting Lord Ram with bow and arrow beside praying Lord Hanuman against a deep indigo night backdrop, framed by fresh marigolds and glowing lamps.',
        image: SITE_IMAGES.rangoliArt,
        alt: 'Grand temple floor rangoli of Lord Ram and Lord Hanuman inscribed Jai Shree Ram and framed with marigolds and brass diyas.',
      },
      {
        id: 'work-rangoli-ganesh',
        title: 'Jai Shree Shakti Maa Temple Rangoli',
        category: 'Rangoli',
        serviceId: 'Rangoli',
        medium: 'Fine Natural Rangoli Pigments, Flower Petals & Brass Diyas',
        dimensions: '4 x 6 ft',
        year: '2026',
        description:
          'Elaborate temple courtyard narrative rangoli depicting Maa Shakti blessing from a sculpted palace balcony above two ceremonial white elephants, bordered with marigold garlands and rose petals.',
        image: SITE_IMAGES.rangoliGanesh,
        alt: 'Detailed temple courtyard rangoli of Jai Shree Shakti Maa above two adorned white elephants surrounded by marigolds and diyas.',
      },
      {
        id: 'work-rangoli-sanskar-bharti',
        title: 'Maa Mahalakshmi Lotus Prosperity Rangoli',
        category: 'Rangoli',
        serviceId: 'Rangoli',
        medium: 'Hand-Blended Shading Rangoli Powders & Ceremonial Lamps',
        dimensions: '8 x 6 ft',
        year: '2024',
        description:
          'Vibrant devotional floor rangoli of Goddess Mahalakshmi seated on a blooming pink lotus showering golden coins beside a graceful peacock, finished with luminous marigold and diya borders.',
        image: SITE_IMAGES.rangoliSanskarBharti,
        alt: 'Vibrant devotional temple floor rangoli of Goddess Mahalakshmi on a lotus with a peacock and golden coins.',
      },
      {
        id: 'work-rangoli-radha-krishna',
        title: 'Shree Ganesh Sculptural Relief Rangoli',
        category: 'Rangoli',
        serviceId: 'Rangoli',
        medium: 'Tonal Sepia-Gold Rangoli Powders, Floral Borders & Brass Urlis',
        dimensions: '3 x 5 ft',
        year: '2018',
        description:
          'Three-dimensional shaded sandstone and gold-toned floor rangoli of Lord Ganesha seated gracefully above ornamental floral garlands, accented with marigold blossoms and brass urlis.',
        image: SITE_IMAGES.rangoliRadhaKrishna,
        alt: 'Sculptural sepia and gold 3D-shaded floor rangoli of Lord Ganesha bordered by marigolds and brass diyas.',
      },
      {
        id: 'work-rangoli-diwali-diya',
        title: 'Mahadev Sheshnag Dhyana Temple Rangoli',
        category: 'Rangoli',
        serviceId: 'Rangoli',
        medium: 'Atmospheric Mineral Rangoli Powders & Brass Lamps',
        dimensions: '8 x 6 ft',
        year: '2021',
        description:
          'Dramatic temple-hall rangoli of meditating Lord Shiva beneath a five-hooded serpent canopy and radiant indigo aura with trishul and mist, edged with festive marigolds and brass lamps.',
        image: SITE_IMAGES.rangoliDiwaliDiya,
        alt: 'Temple floor rangoli of meditating Lord Shiva beneath a five-hooded serpent canopy with glowing blue halo and marigolds.',
      },
      {
        id: 'work-rangoli-kalash-wedding',
        title: 'Serene Sadhu Realistic Portrait Rangoli',
        category: 'Rangoli',
        serviceId: 'Rangoli',
        medium: 'Fine Hyper-Realistic Shading Rangoli Powders',
        dimensions: '5 x 5 ft',
        year: '2025',
        description:
          'Lifelike fine-art portrait rangoli rendered in saffron, turmeric, crimson, and deep charcoal powders capturing the serene gaze, sacred tilak, turban folds, and finely textured beard of a sage.',
        image: SITE_IMAGES.rangoliKalashWedding,
        alt: 'Hyper-realistic fine-art portrait rangoli of a serene sadhu with white tilak, saffron turban, and finely shaded white beard.',
      },
      {
        id: 'work-rangoli-shiva',
        title: "Mother's Love Tribute Portrait Rangoli",
        category: 'Rangoli',
        serviceId: 'Rangoli',
        medium: 'Hand-Blended Portrait Rangoli Powders, Petals & Clay Diyas',
        dimensions: '4 x 4 ft',
        year: '2026',
        description:
          'Deeply moving social-message portrait rangoli depicting a mother cradling her child safely in open waters beside a rescue boat, inscribed in Hindi to honor a mother’s unmatched love.',
        image: SITE_IMAGES.rangoliShiva,
        alt: 'Expressive portrait rangoli of a mother cradling her child safely in water with a Hindi tribute inscription, surrounded by flower petals and clay diyas.',
      },
      {
        id: 'work-rangoli-new-8',
        title: 'Jay Dwarkadhish Temple Rangoli',
        category: 'Rangoli',
        serviceId: 'Rangoli',
        medium: 'Hand-Sifted Mineral Rangoli Powders, Marigolds & Brass Diyas',
        dimensions: '5 x 8 ft',
        year: '2025',
        description:
          'Grand devotional temple-hall floor rangoli of Shree Dwarkadhish playing the flute beneath an ornate golden arch flanked by standing brass lamps, inscribed “Jay Dwarkadhish” in Gujarati calligraphy and framed with marigolds and diyas.',
        image: SITE_IMAGES.rangoliNew8,
        alt: 'Grand temple floor rangoli of Shree Dwarkadhish playing the flute beneath a golden arch, inscribed Jay Dwarkadhish in Gujarati and bordered with marigolds and brass diyas.',
      },
      {
        id: 'work-hanuman-classic-pencil',
        title: 'Bajrangbali Glow Color Pencil Portrait',
        category: 'Pencil Color',
        serviceId: 'Pencil Color',
        medium: 'Artist-Grade Colored Pencils on Archival Black Paper',
        dimensions: '29.7 x 40 cm',
        year: '2025',
        description:
          'Richly layered devotional colored pencil portrait on black paper featuring glowing golden-saffron highlights, intricate crown ornaments, and deep dramatic contrast.',
        image: SITE_IMAGES.botanicalVessel,
        alt: 'Framed devotional Bajrangbali Lord Hanuman colored pencil portrait on black paper by Ravi Arts.',
      },
      {
        id: 'work-radha-krishna-watercolor',
        title: 'Radha Krishna Divine Watercolor Portrait',
        category: 'Water Colour',
        serviceId: 'Water Colour',
        medium: 'Transparent Watercolor on 100% Cotton Paper',
        dimensions: '29.7 x 42.0 cm',
        year: '2018',
        description:
          'Vibrant hand-painted devotional watercolor of Radha and Krishna playing the flute, blending luminous azure washes, warm saffron golds, and expressive brushwork.',
        image: SITE_IMAGES.aboutKeepsake,
        alt: 'Framed devotional Radha Krishna watercolor painting by Ravi Arts.',
      },
    ] as GalleryWork[],
  },

  whyChooseUs: {
    heading: 'Why Collectors Choose Celestine',
    subtitle:
      'Every commission is guided by gallery-grade craftsmanship, transparent milestones, and personal care.',
    pillars: [
      {
        id: 'bespoke',
        icon: 'feather',
        title: 'Individually Composed',
        description:
          'No templates or print runs. Each composition is drafted from scratch around your story, interior palette, and preferred scale.',
      },
      {
        id: 'materials',
        icon: 'gem',
        title: 'Archival Materials',
        description:
          'We work exclusively with 300gsm acid-free cotton paper, Belgian linen, lightfast pigments, and natural mineral finishes built to last decades.',
      },
      {
        id: 'timely',
        icon: 'clock',
        title: 'Clear Turnaround',
        description:
          'Receive a firm completion date before work begins, accompanied by high-resolution progress photographs at every milestone.',
      },
      {
        id: 'presentation',
        icon: 'heart',
        title: 'Heirloom Presentation',
        description:
          'Every piece arrives wrapped in acid-free tissue, wax-sealed kraft linen, and rigid museum-grade protective packaging worldwide.',
      },
    ] as ValuePillar[],
  },

  process: {
    heading: 'How a Commission Unfolds',
    subtitle:
      'A calm, four-step studio journey designed to keep you inspired and informed from first sketch to unboxing.',
    steps: [
      {
        number: '01',
        title: 'Share Your Vision',
        description:
          'Tell us your occasion, desired medium, approximate dimensions, and any reference photographs or mood notes.',
      },
      {
        number: '02',
        title: 'Concept & Study',
        description:
          'Within 48 hours we provide a tailored quote, timeline, and initial tonal layout sketch for your quiet review.',
      },
      {
        number: '03',
        title: 'Studio Creation',
        description:
          'Your artwork is handcrafted layer by layer. Before sealing or framing, we send detailed studio photos for final approval.',
      },
      {
        number: '04',
        title: 'Archival Delivery',
        description:
          'Signed, certificate-backed, and insured from our Portland studio directly to your doorstep anywhere in the world.',
      },
    ] as ProcessStep[],
  },

  testimonials: {
    heading: 'Collector Notes',
    subtitle:
      'Reflections from private collectors, interior designers, and families who have welcomed Celestine into their spaces.',
    items: [
      {
        id: 'rev-1',
        initials: 'E.M.',
        name: 'Elena Marchetti',
        role: 'Principal Interior Stylist, Studio Vale',
        location: 'Seattle, WA',
        rating: 5,
        quote:
          'We commissioned two 24-inch nocturne canvases for a minimalist townhouse dining room. The impasto depth shifts beautifully from morning light to candlelight—our clients were genuinely moved at the reveal.',
      },
      {
        id: 'rev-2',
        initials: 'D.H.',
        name: 'Daniel Hargrove',
        role: 'Anniversary Commission',
        location: 'Chicago, IL',
        rating: 5,
        quote:
          'I shared three blurry photographs from our wedding venue and Celestine turned them into a breathtaking magnolia and olive graphite study. Receiving progress photos before shipping made the entire experience effortless.',
      },
      {
        id: 'rev-3',
        initials: 'N.K.',
        name: 'Nadia Kapoor',
        role: 'Boutique Hotel Curator',
        location: 'Vancouver, BC',
        rating: 5,
        quote:
          'Every sculpted botanical vessel and linen guestbook arrived wax-sealed and immaculate. Finding an atelier that treats small details with this level of restraint and punctuality is rare.',
      },
    ] as Testimonial[],
  },

  faq: {
    heading: 'Frequently Asked Questions',
    subtitle:
      'Everything you need to know before reserving a spot on our studio calendar.',
    items: [
      {
        id: 'faq-1',
        question: 'How far in advance should I reserve a custom commission?',
        answer:
          'Most graphite studies and linen heirloom journals require 7 to 10 business days, while textured nocturne canvases and sculpted vessels take 2 to 3 weeks to cure properly. If you have a specific anniversary or event date, please mention it in your inquiry and we will confirm availability within 12 hours.',
      },
      {
        id: 'faq-2',
        question: 'Can you work from personal photographs or architectural details?',
        answer:
          'Yes. Many of our favorite pieces begin with personal photographs—a family garden, a wedding bouquet, or a quiet coastal horizon. We translate your reference into our signature monochrome charcoal, graphite, and warm ivory palette while preserving every meaningful detail.',
      },
      {
        id: 'faq-3',
        question: 'Will I see the artwork before it is sealed and shipped?',
        answer:
          'Always. You receive a preliminary tonal composition sketch before final execution, followed by detailed daylight photographs of the completed work so you can request subtle adjustments prior to archival sealing and dispatch.',
      },
      {
        id: 'faq-4',
        question: 'Do you ship internationally and how are fragile pieces protected?',
        answer:
          'We ship worldwide via insured tracked couriers. Paper studies are mounted inside rigid acid-free archival sleeves, while canvases and sculpted glass vessels travel in custom double-walled cushioned crates with zero-shift foam.',
      },
      {
        id: 'faq-5',
        question: 'How does pricing and studio deposit work?',
        answer:
          'Because every creation is tailored to your dimensions and medium, we prepare an itemized written quote after hearing your idea. A 40% studio retainer reserves your calendar slot, with the remaining 60% due only after you approve photographs of the finished piece.',
      },
      {
        id: 'faq-6',
        question: 'Do you offer archival framing or gift-ready presentation?',
        answer:
          'Yes. Canvas paintings can be fitted with handcrafted charred oak or brushed brass floater frames, and all creations can include a handwritten cotton-rag gift note sealed in matte black wax at no extra charge.',
      },
    ] as FaqItem[],
  },

  youtube: {
    heading: 'Watch on YouTube',
    subtitle:
      'Step inside the studio for charcoal portrait timelapses, oil & colour pencil demonstrations, and live temple rangoli creations.',
    channelName: "Ravi Bavarva Art's",
    handle: '@ra.arts_179',
    channelUrl: 'https://youtube.com/@ra.arts_179?si=bGZYGR6gU4bNMMhE',
    videosUrl: 'https://www.youtube.com/@ra.arts_179/videos',
    shortsUrl: 'https://www.youtube.com/@ra.arts_179/shorts',
    description:
      'Follow the full artistic process from first graphite outline to final detail—featuring realistic portraits, devotional art, and festive floor rangolis created by hand.',
    highlights: [
      'Hyper-realistic charcoal & pencil portrait timelapses',
      'Oil, acrylic & water colour painting tutorials',
      'Live temple & festive floor rangoli creations',
    ],
    reels: [
      {
        id: 'yt-charcoal-timelapse',
        title: 'Hyper Realistic Charcoal Sketching Portrait',
        format: 'Studio Videos',
        medium: 'Charcoal Sketching',
        href: 'https://youtu.be/-mq8daG3Ai4?si=8D_MYtjo1q18NeSG',
        videoId: '-mq8daG3Ai4',
        thumbnail: SITE_IMAGES.ytThumbCharcoal,
        alt: 'Framed hyper-realistic elder charcoal portrait thumbnail for Ravi Bavarva Arts YouTube timelapse video.',
      },
      {
        id: 'yt-rangoli-shorts',
        title: 'Radha Krishna Oil Painting',
        format: 'Studio Videos',
        medium: 'Oil Painting',
        href: 'https://youtu.be/Uc7HiJd0Xc4?si=ysCtXyMSXYAQploZ',
        videoId: 'Uc7HiJd0Xc4',
        thumbnail: SITE_IMAGES.ytThumbOil,
        alt: 'Framed moonlit Radha Krishna oil painting thumbnail for Ravi Bavarva Arts YouTube video.',
      },
      {
        id: 'yt-color-painting',
        title: 'Jai Shri Ram! Hanuman & Ram Rangoli',
        format: 'Studio Videos',
        medium: 'Rangoli',
        href: 'https://youtu.be/7WQeu2CRJDQ?si=0wX-UYBiFvAWYZSm',
        videoId: '7WQeu2CRJDQ',
        thumbnail: SITE_IMAGES.rangoliArt,
        alt: 'Jai Shri Ram Hanuman and Ram Rangoli YouTube video showcase by Ravi Bavarva Arts.',
      },
    ] as YouTubeReel[],
  },

  ctaBanner: {
    heading: 'Begin Your Creative Journey With Art',
    description:
      'Surprise yourself by adding some interesting art to your space aesthetics now!',
    primaryCta: 'Get a Free Quote',
    secondaryCta: 'Chat on WhatsApp',
  },

  contactSection: {
    heading: 'Begin a Commission',
    subtitle:
      'Share your idea, preferred medium, or gift date below. Every inquiry is answered personally by the artist.',
    serviceOptions: [
      'Graphite Studies',
      'Botanical Vessels',
      'Nocturne Canvas',
      'Heirloom Journals',
      'Bespoke Commissions',
      'Not Sure Yet — Help Me Choose',
    ],
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage || SITE_CONFIG.contact.whatsappPrefill);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${msg}`;
}
