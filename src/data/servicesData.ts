export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  fullDetails: string;
  duration: string;
  cost: string;
  benefits: string[];
  procedureSteps: string[];
  faq: { q: string; a: string }[];
}

export const servicesData: Record<string, ServiceItem> = {
  'root-canal': {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    tagline: 'Painless single & multi-sitting root canal treatment with rotary technology.',
    description: 'Save infected teeth and eliminate tooth pain using modern rotary endodontic technology for comfortable, long-lasting relief.',
    fullDetails: 'At Dr Grover’s Dental Care, we specialize in painless root canal treatments using advanced rotary endodontics. When tooth decay or trauma inflames the internal pulp, our dentists gently disinfect and clean the root canal system, seal it securely, and restore structural integrity with high-grade ceramic or zirconia crowns.',
    duration: 'Single or Multi-Sitting (45 - 60 mins)',
    cost: 'Available on Consultation',
    benefits: [
      'Relieves acute toothache and infection rapidly',
      'Preserves your natural tooth structure',
      'Performed with gentle, modern anesthesia techniques',
      'Restores normal biting and chewing comfort'
    ],
    procedureSteps: [
      'Comprehensive digital dental assessment and diagnosis',
      'Gentle local anesthesia administration for comfort',
      'Painless cleaning of infected pulp using rotary endodontics',
      'Thorough disinfection and bio-compatible canal sealing',
      'Placement of durable ceramic or zirconia protective crown'
    ],
    faq: [
      { q: 'Is root canal treatment painful?', a: 'No. Modern rotary endodontics and effective local numbing make the procedure comfortable, comparable to receiving a standard dental filling.' },
      { q: 'Is a single-sitting root canal possible?', a: 'Yes. Depending on the condition of the tooth and absence of acute swelling, single-sitting root canal therapy can be performed.' }
    ]
  },
  'dental-implants': {
    id: 'dental-implants',
    title: 'Dental Implants',
    tagline: 'Permanent tooth replacement restoring natural chewing strength and smile aesthetics.',
    description: 'High-quality dental implants providing a permanent, secure, and natural-looking solution for missing teeth.',
    fullDetails: 'Dental implants represent the modern standard for replacing missing teeth. A biocompatible titanium post is gently placed into the jawbone, acting as a stable root for a custom-crafted zirconia or ceramic crown. This prevents jawbone loss and restores full chewing ability without impacting adjacent teeth.',
    duration: 'Multi-stage Treatment Plan',
    cost: 'Available on Consultation',
    benefits: [
      'Looks, feels, and functions like a natural tooth',
      'Helps prevent jawbone resorption and facial sagging',
      'Provides firm, slip-free biting and speech clarity',
      'Long-lasting solution with proper oral hygiene'
    ],
    procedureSteps: [
      'Clinical consultation and digital bone structure evaluation',
      'Gentle placement of the biocompatible implant fixture',
      'Integration phase allowing the implant to bond securely',
      'Custom abutment placement and digital impression',
      'Fitting of high-strength zirconia or ceramic crown'
    ],
    faq: [
      { q: 'How long do dental implants last?', a: 'With good oral hygiene, routine cleanings, and regular checkups, dental implants can last for decades or a lifetime.' },
      { q: 'Can multiple missing teeth be replaced with implants?', a: 'Yes. Single implants, implant-supported bridges, or full-arch restorations can be planned according to individual dental needs.' }
    ]
  },
  'teeth-cleaning': {
    id: 'teeth-cleaning',
    title: 'Teeth Cleaning & Scaling',
    tagline: 'Ultrasonic scaling and polishing for fresh breath and healthy gums.',
    description: 'Professional ultrasonic cleaning to remove stubborn plaque, tartar, and stains, preventing gum disease and freshening breath.',
    fullDetails: 'Daily brushing alone cannot remove calcified tartar deposits. Dr Grover’s Dental Care offers gentle ultrasonic scaling to eliminate plaque, calculus, and surface discoloration from teeth and beneath the gumline, followed by professional polishing to keep teeth smooth and clean.',
    duration: '30 - 45 minutes',
    cost: 'Available on Consultation',
    benefits: [
      'Prevents gum bleeding, inflammation, and periodontal disease',
      'Removes tough tea, coffee, and tobacco stains',
      'Eliminates bad breath causes at the source',
      'Maintains long-term oral and tooth health'
    ],
    procedureSteps: [
      'Oral examination of teeth and gum tissue health',
      'Ultrasonic scaling to dislodge plaque and tartar deposits',
      'Gentle subgingival cleaning where indicated',
      'Enamel polishing with fine grit dental paste',
      'Personalized oral hygiene counseling and brushing tips'
    ],
    faq: [
      { q: 'Does teeth cleaning make teeth loose or sensitive?', a: 'No. Professional ultrasonic scaling safely removes harmful tartar buildup that damages gums; it does not harm enamel or loosen teeth.' },
      { q: 'How often should I get my teeth cleaned?', a: 'A routine dental cleaning is recommended every 6 months to maintain optimal gum health.' }
    ]
  },
  'teeth-whitening': {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    tagline: 'Safe, clinical teeth whitening for a noticeably brighter, radiant smile.',
    description: 'Professional teeth whitening treatments designed to remove deep stains and enhance the natural brilliance of your smile.',
    fullDetails: 'Professional dental whitening effectively lifts stubborn stains caused by food, tea, coffee, and age. Under direct clinical supervision, we apply dental-grade whitening agents that safely brighten tooth enamel without weakening tooth structure or causing lasting sensitivity.',
    duration: '45 - 60 minutes',
    cost: 'Available on Consultation',
    benefits: [
      'Significantly lightens tooth shade in a single clinical session',
      'Clinically supervised for maximum gum and enamel safety',
      'Boosts smile aesthetics and everyday confidence',
      'Provides even, natural-looking results'
    ],
    procedureSteps: [
      'Shade assessment and clinical examination',
      'Protective barrier application to shield gums and soft tissues',
      'Careful application of professional whitening formulation',
      'Light activation cycle to lift deep enamel stains',
      'Post-whitening guidance to maintain a bright shade'
    ],
    faq: [
      { q: 'How long do whitening results last?', a: 'Whitening results typically last from 1 to 2 years, depending on dietary habits and regular oral hygiene.' },
      { q: 'Will whitening damage my enamel?', a: 'No. Professional whitening performed by dental clinicians is safe and preserves the health of your tooth enamel.' }
    ]
  },
  'invisalign': {
    id: 'invisalign',
    title: 'Orthodontics & Clear Aligners',
    tagline: 'Modern braces and clear aligner consultations for discreet teeth alignment.',
    description: 'Straighten crooked teeth, correct spacing, and resolve bite issues with custom clear aligners, ceramic braces, and metal braces.',
    fullDetails: 'Orthodontic care at Dr Grover’s Dental Care addresses misaligned teeth, spacing, and bite irregularities for both children and adults. We provide consultations for modern clear aligners—transparent, removable trays that straighten teeth discreetly—as well as ceramic and metal braces.',
    duration: 'Personalized Treatment Plan',
    cost: 'Available on Consultation',
    benefits: [
      'Discreet and virtually invisible alignment options',
      'Removable aligners make eating and brushing effortless',
      'Corrects crowding, spacing, and bite relationships',
      'Enhances facial symmetry and long-term chewing function'
    ],
    procedureSteps: [
      'Orthodontic assessment and bite analysis',
      'Digital diagnostic planning and teeth mapping',
      'Selection of treatment system (clear aligners or braces)',
      'Custom fabrication and precise fitting of appliances',
      'Periodic progress reviews and retainer planning'
    ],
    faq: [
      { q: 'Am I an eligible candidate for clear aligners?', a: 'Most mild to moderate crowding, spacing, and alignment concerns can be successfully treated with clear aligners.' },
      { q: 'How many hours a day should aligners be worn?', a: 'For best results, aligners should be worn for 20 to 22 hours daily, removing them only for meals and brushing.' }
    ]
  },
  'cosmetic-dentistry': {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry & Crowns',
    tagline: 'Zirconia crowns, aesthetic bridges, and smile makeovers for natural beauty.',
    description: 'Transform chipped, worn, or discolored teeth with high-strength zirconia and ceramic crowns, bridges, and aesthetic restorations.',
    fullDetails: 'Our cosmetic dentistry focuses on restoring damaged teeth and enhancing smile harmony. Utilizing natural-looking zirconia and ceramic materials, we craft crowns, fixed bridges, and cosmetic composite restorations designed to blend seamlessly with your natural teeth in shade, texture, and durability.',
    duration: '2 - 3 Visits',
    cost: 'Available on Consultation',
    benefits: [
      'Durable zirconia and ceramic materials for natural appearance',
      'Restores chipped, broken, or heavily filled teeth',
      'Fixed dental bridges to replace missing tooth gaps',
      'Long-lasting aesthetic results that resist staining'
    ],
    procedureSteps: [
      'Smile consultation and cosmetic tooth evaluation',
      'Gentle tooth preparation and digital impression taking',
      'Temporary protection while custom restorations are crafted',
      'Precision shade matching and try-in verification',
      'Permanent bonding with medical-grade dental adhesives'
    ],
    faq: [
      { q: 'Why choose zirconia or ceramic crowns?', a: 'Zirconia and ceramic crowns provide superior strength, lifelike translucency, and are completely metal-free for biocompatibility.' },
      { q: 'How long do dental crowns and bridges last?', a: 'High-quality crowns and bridges typically last 10 to 15 years or longer with proper oral care.' }
    ]
  },
  'pediatric-dentistry': {
    id: 'pediatric-dentistry',
    title: 'Pediatric Dental Care',
    tagline: 'Gentle, reassuring dental care for infants, children, and teenagers.',
    description: 'Friendly preventive dental care including cavity prevention, fluoride treatments, and habit counseling for growing smiles.',
    fullDetails: 'We believe in fostering positive, stress-free dental experiences from an early age. Dr Grover’s Dental Care provides gentle checkups, cavity prevention, fluoride applications, and habit counseling in a welcoming environment that puts children and parents at ease.',
    duration: '30 - 45 minutes',
    cost: 'Available on Consultation',
    benefits: [
      'Gentle approach that eliminates dental fear and anxiety',
      'Fluoride applications to strengthen developing enamel',
      'Early detection and prevention of childhood tooth decay',
      'Constructive guidance on diet, oral hygiene, and habits'
    ],
    procedureSteps: [
      'Friendly introduction to the dental chair and instruments',
      'Gentle visual examination of teeth and jaw development',
      'Light teeth cleaning and plaque removal',
      'Preventive fluoride varnish application if indicated',
      'Positive reinforcement and brushing guidance for children'
    ],
    faq: [
      { q: 'When should a child first visit the dentist?', a: 'It is recommended to bring children for their first checkup around their first birthday or when their first tooth emerges.' },
      { q: 'How does fluoride help children’s teeth?', a: 'Fluoride strengthens tooth enamel and makes teeth significantly more resistant to acids and cavity-causing bacteria.' }
    ]
  }
};

export const getServiceSchema = (service: ServiceItem) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    'name': service.title,
    'description': service.description,
    'procedureType': 'NoninvasiveProcedure',
    'bodyLocation': 'Mouth',
    'provider': {
      '@type': 'Dentist',
      'name': "Dr Grover's Dental Care",
      'telephone': '+91 9919974709'
    }
  };
};
