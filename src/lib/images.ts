/** Local luxury imagery — paths under /public/images */
export const IMAGES = {
  hero: {
    src: '/images/hero-kestrel.jpg',
    alt: 'Luxury modern home exterior at dusk in a desert hillside community near Las Vegas',
  },
  exterior: {
    src: '/images/luxury-exterior.jpg',
    alt: 'Contemporary luxury home exterior with clean architectural lines',
  },
  interior: {
    src: '/images/living-room.jpg',
    alt: 'Bright open-concept living room in a luxury new construction home',
  },
  kitchen: {
    src: '/images/modern-kitchen.jpg',
    alt: 'Modern gourmet kitchen with island in a Kestrel Village–style new home',
  },
  pool: {
    src: '/images/pool-amenity.jpg',
    alt: 'Resort-style backyard pool and patio at a luxury Summerlin residence',
  },
  vista: {
    src: '/images/desert-vista.jpg',
    alt: 'Mountain and valley vista near Summerlin West and Red Rock Canyon',
  },
  redRock: {
    src: '/images/red-rock.jpg',
    alt: 'Red Rock Canyon cliffs west of Kestrel Village in Summerlin West',
  },
  neighborhood: {
    src: '/images/neighborhood.jpg',
    alt: 'Tree-lined residential street of new luxury homes',
  },
  sunset: {
    src: '/images/sunset-home.jpg',
    alt: 'Luxury home facade glowing in golden-hour sunset light',
  },
  consultation: {
    src: '/images/consultation.jpg',
    alt: 'Buyer consultation meeting with a real estate advisor',
  },
  tour: {
    src: '/images/buyer-tour.jpg',
    alt: 'Keys and closing documents for a Las Vegas home purchase',
  },
  familyHome: {
    src: '/images/family-home.jpg',
    alt: 'Spacious single-family home exterior with landscaped front entry',
  },
  luxuryInterior: {
    src: '/images/luxury-interior.jpg',
    alt: 'Furnished luxury interior living space with natural light',
  },
} as const;

export type ImageKey = keyof typeof IMAGES;
