import doctor1Img from '../assets/images/doctor_1.webp';
import doctor2Img from '../assets/images/doctor_2.webp';
import doctor3Img from '../assets/images/doctor_3.webp';

export interface DoctorItem {
  id: string;
  name: string;
  qualification: string;
  experience: string;
  specialization: string;
  image: string;
  bio: string;
  credentials: string[];
  schedule: string[];
  faq: { q: string; a: string }[];
}

export const doctorsData: Record<string, DoctorItem> = {
  'dr-rohit-grover': {
    id: 'dr-rohit-grover',
    name: 'Dr. Rohit Grover',
    qualification: 'Dental Surgeon',
    experience: '20+ Years',
    specialization: 'Root Canal, Implants & Restorative Dentistry',
    image: doctor1Img,
    bio: "Dr. Rohit Grover leads Dr Grover's Dental Care in Lucknow with over 20 years of clinical practice. He specializes in single and multi-sitting painless rotary root canals, dental implants, and restorative treatments, focusing on patient comfort and preserving natural tooth structure.",
    credentials: [
      "Senior Dental Practitioner — Dr Grover's Dental Care",
      'Specialist in Modern Rotary Endodontics & Painless Root Canal',
      'Advanced Dental Implant Restorations & Prosthetics',
      'Over 20+ Years of Clinical Dental Practice in Lucknow'
    ],
    schedule: [
      'Monday - Friday (10:00 AM - 02:00 PM, 05:00 PM - 09:00 PM)',
      'Saturday (01:00 PM - 07:00 PM)',
      'Sunday (01:00 PM - 07:00 PM)'
    ],
    faq: [
      { q: 'What approach does Dr. Rohit Grover take for root canals?', a: 'Dr. Rohit Grover utilizes modern rotary endodontic equipment to perform efficient, comfortable, and pain-free single or multiple-sitting root canal procedures.' },
      { q: 'Are dental implant consultations available?', a: 'Yes. Dr. Rohit Grover provides complete evaluations for permanent tooth replacement with high-quality dental implants and crowns.' }
    ]
  },
  'dr-shivanjali': {
    id: 'dr-shivanjali',
    name: 'Dr. Shivanjali',
    qualification: 'Dental Surgeon',
    experience: 'Senior Dental Surgeon',
    specialization: 'Oral Surgery, Extractions & Patient Care',
    image: doctor2Img,
    bio: "Dr. Shivanjali is known for her gentle, empathetic nature and patient-centered approach at Dr Grover's Dental Care. She specializes in safe and comfortable tooth extractions, preventive dentistry, and identifying root causes to deliver reassuring, stress-free care.",
    credentials: [
      "Consultant Dental Surgeon — Dr Grover's Dental Care",
      'Specialist in Painless Tooth Extractions & Oral Care',
      'Preventive Dental Health & Patient Counseling',
      'Dedicated to Empathetic, Gentle Patient Treatment'
    ],
    schedule: [
      'Monday - Friday (10:00 AM - 02:00 PM, 05:00 PM - 09:00 PM)',
      'Saturday (01:00 PM - 07:00 PM)',
      'Sunday (01:00 PM - 07:00 PM)'
    ],
    faq: [
      { q: 'How does Dr. Shivanjali ensure comfortable extractions?', a: 'Dr. Shivanjali emphasizes gentle technique, thorough local anesthesia, and clear patient guidance to ensure extractions are stress-free and smooth.' },
      { q: 'Does Dr. Shivanjali treat pediatric dental cases?', a: 'Yes, she provides gentle checkups, habit counseling, and preventive oral care for children in a reassuring environment.' }
    ]
  },
  'dr-sulabh-grover': {
    id: 'dr-sulabh-grover',
    name: 'Dr. Sulabh Grover',
    qualification: 'Orthodontist',
    experience: 'Specialist Orthodontist',
    specialization: 'Orthodontics & Clear Aligners',
    image: doctor3Img,
    bio: "Dr. Sulabh Grover provides specialized orthodontic care across Grover dental practices in Lucknow. He focuses on modern alignment solutions including clear aligners, ceramic braces, and conventional braces for children and adults to achieve natural, confident smiles.",
    credentials: [
      'Consultant Orthodontist',
      'Specialist in Clear Aligners & Invisible Braces',
      'Dentofacial Orthopedics & Malocclusion Correction',
      'Comprehensive Smile Design and Tooth Straightening'
    ],
    schedule: [
      'Monday - Friday (10:00 AM - 02:00 PM, 05:00 PM - 09:00 PM)',
      'Saturday (01:00 PM - 07:00 PM)',
      'Sunday (01:00 PM - 07:00 PM)'
    ],
    faq: [
      { q: 'What types of braces are offered?', a: 'Dr. Sulabh Grover consults on metal braces, aesthetic ceramic braces, and removable clear aligners tailored to patient needs.' },
      { q: 'Who is eligible for clear aligners?', a: 'Both teenagers and adults with crowding, spacing, or bite issues can be assessed for clear aligner treatment.' }
    ]
  }
};

export const getDoctorSchema = (doc: DoctorItem) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    'name': doc.name,
    'jobTitle': doc.qualification,
    'worksFor': {
      '@type': 'MedicalClinic',
      'name': "Dr Grover's Dental Care",
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Basement Floor, Galaxy Hotel Building, B2, Aishbagh Chauraha',
        'addressLocality': 'Naka Hindola, Lucknow',
        'addressRegion': 'Uttar Pradesh',
        'postalCode': '226004',
        'addressCountry': 'IN'
      }
    },
    'description': doc.bio,
    'memberOf': doc.credentials.map(cred => ({
      '@type': 'Organization',
      'name': cred.split(' — ').slice(-1)[0]
    }))
  };
};
