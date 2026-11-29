export interface ReviewItem {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
}

export const googleBusinessProfile = {
  rating: 4.9,
  reviewsCount: '103+',
  mapsUrl: 'https://maps.app.goo.gl/rYuJWrgQvEDWCTYP7',
  placeId: 'ChIJVRC6y4H9mzkReMnpIkkgb2Y'
};

export const googleReviews: ReviewItem[] = [
  {
    id: 1,
    author: 'divya karara',
    rating: 5,
    text: 'An absolutely wonderful dental experience. From the warm and welcoming staff to the professional and gentle care, everything was handled with so much patience and attention. The entire process was smooth, comfortable, and reassuring. I truly appreciate the expertise and kindness shown throughout my visit. Definitely one of the best dental experiences I’ve had! Highly recommended.',
    date: 'September 2026',
    avatar: 'https://lh3.googleusercontent.com/a/ACg8ocL8tvuw6PMdnx1KQ0_cp_eXSIEINAtxTZJyq00fSng3-FDagw=s120-c-rp-mo-br100'
  },
  {
    id: 2,
    author: 'ram mohan singh',
    rating: 5,
    text: 'I had a great experience at Dr. Grover’s Dental Clinic, Lucknow, during my tooth extraction. Dr. Shivanjali’s empathetic nature and caring approach made me feel comfortable throughout. The team is highly professional and focuses on understanding the root cause before recommending treatment. Truly excellent care and highly recommended!',
    date: 'September 2026',
    avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjWyAOR7f1LtUgIF7AlI6QYKBuH0WNNPc9v312Di4qgbBTqnnQdW3Q=s120-c-rp-mo-ba12-br100'
  },
  {
    id: 3,
    author: 'Jay Sons',
    rating: 5,
    text: 'Sir dr. Rohit ji and dr. Shivanjali mam provide excellent traetment, and i feel much better.',
    date: 'September 2026',
    avatar: 'https://lh3.googleusercontent.com/a/ACg8ocL8PRM2paPtfuR-dnUVRMKNl_aIc9UJYsVg-RlyY1ZvBsaCvLU=s120-c-rp-mo-br100'
  },
  {
    id: 4,
    author: 'ritesh sawhney',
    rating: 5,
    text: 'Best dental treatment,patient since 10 yrs',
    date: 'September 2026',
    avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjW6QI_8SjfEFgpPTlIW5vww-0SZwfWE_--33z_Nkib2o1Expq0=s120-c-rp-mo-br100'
  },
  {
    id: 5,
    author: 'Muskan Rathour',
    rating: 5,
    text: 'Good and veri  dental clinic and dr. So veri nice',
    date: 'September 2026',
    avatar: 'https://lh3.googleusercontent.com/a/ACg8ocKP2QAcOx0GemN08E6VDosWUyL4_lRpUM5o83GyM9xpzyqjNA=s120-c-rp-mo-br100'
  },
  {
    id: 6,
    author: 'BP Singh',
    rating: 5,
    text: 'Excellent treatment',
    date: 'September 2026',
    avatar: 'https://lh3.googleusercontent.com/a/ACg8ocLmICC_E8dYTBEYfAoftzhzJv9AG7tdzbU8YqvvS-r_glGZEA=s120-c-rp-mo-br100'
  }
];

export const insurancePartners = [
  { name: 'CGHS / Cashless', type: 'Assistance' },
  { name: 'Major TPA & Insurances', type: 'Supported' },
  { name: 'UPI & QR Payment', type: 'Instant' },
  { name: 'Debit & Credit Cards', type: 'Accepted' },
  { name: 'Net Banking', type: 'Available' },
  { name: 'Flexible Payment Plans', type: 'Available' }
];

export const serviceAreas = [
  'Naka Hindola, Lucknow',
  'Aishbagh, Lucknow',
  'Charbagh, Lucknow',
  'Aminabad, Lucknow',
  'Nirala Nagar, Lucknow',
  'Alambagh, Lucknow',
  'Hazratganj, Lucknow'
];

export const nearbyLocations = [
  'Galaxy Hotel Building, B2, Aishbagh Chauraha',
  'Charbagh Railway Station (1.2 km)',
  'Aishbagh Railway Station (1.0 km)',
  'Naka Hindola Central Market (0.3 km)'
];

export const businessHours = {
  weekday: '10:00 AM - 2:00 PM, 5:00 PM - 9:00 PM',
  saturday: '1:00 PM - 7:00 PM',
  sunday: '1:00 PM - 7:00 PM',
  emergency: 'Call +91 99199 74709'
};

export const emergencyContact = {
  phone: '+91 99199 74709',
  text: 'WhatsApp: +91 99199 74709',
  guidelines: 'For severe tooth pain, emergency extractions, swelling, or trauma, contact our emergency helpline directly for priority assistance.'
};

export const getDentistSchema = () => {
  const siteUrl = 'https://grover-dental-care.vercel.app';
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    'name': "Dr Grover's Dental Care",
    'alternateName': 'Grover Dental Care',
    'description': "Dr Grover's Dental Care is a dental clinic in Naka Hindola, Lucknow, providing family dental care and treatments including root canals, dental implants, and crowns.",
    'image': `${siteUrl}/hero.webp`,
    'logo': `${siteUrl}/logo.webp`,
    '@id': `${siteUrl}/#dentist`,
    'url': siteUrl,
    'sameAs': [
      googleBusinessProfile.mapsUrl,
      'https://www.instagram.com/drgroversdentalcare/',
      'https://youtube.com/@dr.groversdentalcare'
    ],
    'telephone': '+91 9919974709',
    'priceRange': '₹₹',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Basement Floor, Galaxy Hotel Building, B2, Aishbagh Chauraha',
      'addressLocality': 'Naka Hindola, Lucknow',
      'addressRegion': 'Uttar Pradesh',
      'postalCode': '226004',
      'addressCountry': 'IN'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 26.8373522,
      'longitude': 80.9202675
    },
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        'opens': '10:00',
        'closes': '14:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        'opens': '17:00',
        'closes': '21:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Saturday', 'Sunday'],
        'opens': '13:00',
        'closes': '19:00'
      }
    ],
    'areaServed': serviceAreas.map(area => ({
      '@type': 'AdministrativeArea',
      'name': area
    }))
  };
};

export const getBreadcrumbSchema = (crumbs: { name: string; url: string }[]) => {
  const siteUrl = 'https://grover-dental-care.vercel.app';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': crumb.name,
      'item': `${siteUrl}${crumb.url}`
    }))
  };
};
