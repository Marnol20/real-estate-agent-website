/**
 * EDITABLE PORTFOLIO DATA CONFIGURATION
 * -----------------------------------------------------------------------------
 * Update all placeholders in this single file as verified agent details,
 * official Kalea Heights specifications, pricing, and official photography
 * become available.
 */

export const AGENT_INFO = {
  fullName: 'Jaydel Gabuya',
  brandMark: 'JG.',
  brandName: 'Jaydel Gabuya',
  position: 'Property Consultant',
  featuredDevelopment: 'Kalea Heights by DMCI Homes',
  location: 'Cebu City, Philippines',
  // Set profileImage to a path like '/images/jaydel-portrait.jpg' once available.
  profileImage: '/images/jaydel-portrait.jpg',
  profileImageAlt: 'Jaydel Gabuya — Property Consultant',
  introHeadline: 'Meet Your Property Consultant',
  bioParagraphs: [
    'Choosing a condominium is both a lifestyle decision and a meaningful long-term commitment. As your dedicated Property Consultant, I provide attentive, personalized assistance to help you explore condominium options at Kalea Heights by DMCI Homes with clarity and confidence.',
    'Whether you are searching for a primary residence in Cebu City or evaluating a property for your future plans, my focus is on listening to your priorities, sharing clear project information, and guiding you step by step through your inquiry and property presentation.',
  ],
  // Editable placeholders — replace only with verified credentials & details.
  editableDetails: [
    {
      label: 'Featured Development',
      value: 'Kalea Heights by DMCI Homes',
      isPlaceholder: false,
    },
    {
      label: 'Service Area',
      value: 'Cebu City, Philippines',
      isPlaceholder: false,
    },
    {
      label: 'Consultation Format',
      value: '[Editable: Online & In-Person Presentations]',
      isPlaceholder: true,
    },
    {
      label: 'Credentials / Registration',
      value: '[Editable: Add Verified Registration or Bio Details]',
      isPlaceholder: true,
    },
  ],
};

export const HERO_CONTENT = {
  eyebrow: 'Kalea Heights · Cebu City, Philippines',
  eyebrowMapUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Kalea+Heights+by+DMCI+Homes,+Good+Shepherd+Road,+Banawa,+Guadalupe,+Cebu+City,+Philippines',
  headline: 'Find Your Place. Build Your Future.',
  supportingText:
    'Discover condominium living at Kalea Heights, Cebu City. Let me help you explore a property that fits your lifestyle and goals.',
  primaryCta: 'Explore Kalea Heights',
  secondaryCta: 'Contact Me',
  image: '/images/hero-exterior.jpg',
  imageAlt:
    'Illustrative modern tropical luxury condominium exterior concept placeholder',
  imageNotice: 'Illustrative Architectural Placeholder — Replace with Official Kalea Heights Image',
};

export const FEATURED_PROPERTY = {
  eyebrow: 'Featured Development',
  heading: 'Discover Kalea Heights',
  name: 'Kalea Heights',
  developer: 'DMCI Homes',
  location: 'Good Shepherd Road, Banawa, Guadalupe, Cebu City',
  summary:
    'A contemporary residential condominium development by DMCI Homes situated in Banawa, Guadalupe, Cebu City. Designed for modern urban comfort, Kalea Heights brings together multiple residential towers, diverse unit configurations, and thoughtfully planned residential amenities.',
  highlights: [
    'Residential condominium development',
    'Multiple residential towers',
    'Different condominium unit configurations',
    'Modern residential amenities',
    'Designed for contemporary condominium living',
  ],
  overviewCards: [
    {
      title: 'Developer',
      value: 'DMCI Homes',
      note: 'Featured residential development',
      isPlaceholder: false,
    },
    {
      title: 'Location',
      value: 'Banawa, Guadalupe, Cebu City',
      note: 'Good Shepherd Road, Cebu City',
      isPlaceholder: false,
    },
    {
      title: 'Unit Configurations',
      value: '1-BR, 2-BR & 3-BR Units',
      note: '[Editable: Confirm exact cuts & layouts]',
      isPlaceholder: true,
    },
    {
      title: 'Pricing & Payment Terms',
      value: '[Upon Request]',
      note: '[Editable: Add official rates & terms once confirmed]',
      isPlaceholder: true,
    },
  ],
  featureImage: '/images/amenity-lounge.jpg',
  featureImageAlt: 'Illustrative luxury condominium architectural lounge concept placeholder',
  featureImageNotice: 'Illustrative Concept Placeholder — Replace with Official Project Photo',
};

export const UNIT_TYPES = [
  {
    id: 'one-bedroom',
    name: 'One-Bedroom Unit',
    selectValue: 'One-Bedroom Unit',
    tagline: 'Refined contemporary living tailored for individuals or couples.',
    floorArea: '[Editable: Floor Area TBD]',
    price: '[Editable: Price Upon Request]',
    availability: '[Editable: Check Current Availability]',
    image: '/images/unit-1br.jpg',
    imageAlt: 'Illustrative one-bedroom luxury condominium interior placeholder',
    imageNotice: 'Illustrative Interior Placeholder',
  },
  {
    id: 'two-bedroom',
    name: 'Two-Bedroom Unit',
    selectValue: 'Two-Bedroom Unit',
    tagline: 'Balanced space and comfort for growing households or home-office lifestyles.',
    floorArea: '[Editable: Floor Area TBD]',
    price: '[Editable: Price Upon Request]',
    availability: '[Editable: Check Current Availability]',
    image: '/images/unit-2br.jpg',
    imageAlt: 'Illustrative two-bedroom luxury condominium interior placeholder',
    imageNotice: 'Illustrative Interior Placeholder',
  },
  {
    id: 'three-bedroom',
    name: 'Three-Bedroom Unit',
    selectValue: 'Three-Bedroom Unit',
    tagline: 'Generous residential proportions crafted for elevated family living.',
    floorArea: '[Editable: Floor Area TBD]',
    price: '[Editable: Price Upon Request]',
    availability: '[Editable: Check Current Availability]',
    image: '/images/unit-3br.jpg',
    imageAlt: 'Illustrative three-bedroom luxury condominium interior placeholder',
    imageNotice: 'Illustrative Interior Placeholder',
  },
];

export const AMENITIES = [
  {
    id: 'pool-leisure',
    title: 'Swimming Pool & Leisure Deck',
    category: 'Placeholder Amenity',
    description:
      '[Editable Placeholder] Resort-inspired aquatic and poolside lounge spaces for relaxation and everyday unwinding. Update with verified Kalea Heights pool specifications and official visuals.',
    image: '/images/amenity-pool.jpg',
    imageAlt: 'Illustrative condominium pool deck concept placeholder',
    imageNotice: 'Illustrative Placeholder — Official Specs Pending',
  },
  {
    id: 'arrival-lounge',
    title: 'Arrival Lobby & Lounge Spaces',
    category: 'Placeholder Amenity',
    description:
      '[Editable Placeholder] Welcoming architectural reception and shared resident lounges designed for comfort and convenience. Replace with official development details when available.',
    image: '/images/amenity-lounge.jpg',
    imageAlt: 'Illustrative condominium lobby lounge concept placeholder',
    imageNotice: 'Illustrative Placeholder — Official Specs Pending',
  },
  {
    id: 'gardens-open-spaces',
    title: 'Landscaped Gardens & Open Areas',
    category: 'Placeholder Amenity',
    description:
      '[Editable Placeholder] Thoughtfully landscaped greenery and breathable outdoor environments for peaceful walks and community leisure. Update with verified site amenities.',
    image: '/images/hero-exterior.jpg',
    imageAlt: 'Illustrative condominium exterior gardens concept placeholder',
    imageNotice: 'Illustrative Placeholder — Official Specs Pending',
  },
  {
    id: 'indoor-wellness',
    title: 'Indoor Lifestyle & Wellness Facilities',
    category: 'Placeholder Amenity',
    description:
      '[Editable Placeholder] Dedicated indoor recreational and wellness facilities crafted for modern condominium living. Replace with confirmed facility list and official photographs.',
    image: '/images/unit-2br.jpg',
    imageAlt: 'Illustrative condominium indoor lifestyle space placeholder',
    imageNotice: 'Illustrative Placeholder — Official Specs Pending',
  },
];

export const VALUE_PROPOSITIONS = [
  {
    number: '01',
    icon: 'UserCheck',
    title: 'Personalized Assistance',
    description:
      'Help buyers explore property options based on their preferences.',
  },
  {
    number: '02',
    icon: 'Compass',
    title: 'Property Guidance',
    description:
      'Provide information and guidance throughout the property selection process.',
  },
  {
    number: '03',
    icon: 'MessageSquare',
    title: 'Convenient Communication',
    description:
      'Make property inquiries and consultations accessible.',
  },
  {
    number: '04',
    icon: 'ShieldCheck',
    title: 'Buyer Support',
    description:
      "Assist interested buyers throughout the purchasing process, within the agent's authorized responsibilities.",
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gallery-1',
    title: 'Condominium Exterior Architecture',
    category: 'Exterior',
    caption:
      'Illustrative architectural concept placeholder. Replace with official Kalea Heights facade photography.',
    image: '/images/hero-exterior.jpg',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'gallery-2',
    title: 'Resort-Style Pool & Podium Deck',
    category: 'Amenities',
    caption:
      'Illustrative amenity concept placeholder. Replace with official Kalea Heights amenity photography.',
    image: '/images/amenity-pool.jpg',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gallery-3',
    title: 'Grand Lobby & Courtyard',
    category: 'Architecture',
    caption:
      'Illustrative interior architecture placeholder. Replace with official Kalea Heights lobby visuals.',
    image: '/images/amenity-lounge.jpg',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gallery-4',
    title: 'One-Bedroom Concept Interior',
    category: 'Interiors',
    caption:
      'Illustrative 1-Bedroom interior placeholder. Replace with official Kalea Heights model unit photo.',
    image: '/images/unit-1br.jpg',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gallery-5',
    title: 'Two-Bedroom Living & Dining',
    category: 'Interiors',
    caption:
      'Illustrative 2-Bedroom interior placeholder. Replace with official Kalea Heights model unit photo.',
    image: '/images/unit-2br.jpg',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gallery-6',
    title: 'Three-Bedroom Panoramic Suite',
    category: 'Environment',
    caption:
      'Illustrative residence & surrounding view placeholder. Replace with official Kalea Heights imagery.',
    image: '/images/unit-3br.jpg',
    spanClass: 'md:col-span-2 md:row-span-1',
  },
];

export const CONTACT_CONFIG = {
  heading: "Let's Connect",
  subheading:
    'Have questions about Kalea Heights or want to request a property presentation? Send an inquiry below or reach out through the channels listed here.',
  /**
   * FRONTEND GMAIL COMPOSE RECIPIENT (Editable)
   * ---------------------------------------------------------------------------
   * When formEndpoint is empty, clicking "Send Inquiry" opens Gmail Compose
   * directly with the visitor's formatted message ready to send to this email.
   * Replace with Jaydel Gabuya's official Gmail address.
   */
  recipientEmail: '',
  /**
   * OPTIONAL BACKEND FORM ENDPOINT (Editable)
   * ---------------------------------------------------------------------------
   * Leave empty ('') for frontend-only Gmail Compose redirect.
   * To enable direct POST submissions instead, set a Formspree, Web3Forms, or
   * custom backend endpoint URL here.
   */
  formEndpoint: '',
  channels: [
    {
      id: 'facebook',
      label: 'Facebook',
      value: '[Editable: Add Official Facebook Page]',
      href: null,
      isPlaceholder: true,
    },
    {
      id: 'messenger',
      label: 'Messenger',
      value: '[Editable: Add Messenger Direct Link]',
      href: null,
      isPlaceholder: true,
    },
    {
      id: 'phone',
      label: 'Phone Number',
      value: '[Editable: Add Mobile / Viber Number]',
      href: null,
      isPlaceholder: true,
    },
    {
      id: 'email',
      label: 'Email Address',
      value: '[Editable: Add Official Email Address]',
      href: null,
      isPlaceholder: true,
    },
  ],
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'Featured Property', href: '#featured-property' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Contact', href: '#contact' },
];
