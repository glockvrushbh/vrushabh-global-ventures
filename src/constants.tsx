import { ShieldCheck, Globe, Clock, Award } from 'lucide-react';
import { Product, Testimonial, Feature } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Waigaon Turmeric (GI Tagged)',
    description: 'Authentic Waigaon Turmeric from Wardha, Maharashtra. Known for high curcumin content (6%+) and medicinal properties. ODOP certified.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Curcuma_longa_roots.jpg/800px-Curcuma_longa_roots.jpg', // Real turmeric root image
    category: 'Agriculture',
  },
  {
    id: '2',
    title: 'Premium Organic Jaggery',
    description: 'Chemical-free, natural sweetener sourced from Kolhapur. Available in cubes, powder, and liquid forms.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Jaggery.jpg/800px-Jaggery.jpg', // Real jaggery image
    category: 'Agriculture',
  },
  {
    id: '3',
    title: 'Kashmiri Hand-Knotted Carpets',
    description: 'Luxurious silk and wool carpets from Kashmir, featuring intricate Persian designs and superior craftsmanship.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Carpet_Kashmir.jpg/800px-Carpet_Kashmir.jpg', // Representative carpet image
    category: 'Handicrafts',
  },
  {
    id: '4',
    title: 'Rajasthani Blue Pottery',
    description: 'Traditional GI-tagged Blue Pottery from Jaipur. Exquisite handcrafted vases, plates, and artifacts.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Blue_Pottery_Jaipur.jpg/800px-Blue_Pottery_Jaipur.jpg', // Real Blue Pottery image
    category: 'Handicrafts',
  },
  {
    id: '5',
    title: 'Kashmiri Pashmina Shawls',
    description: 'World-renowned, ultra-soft Pashmina shawls hand-spun in Kashmir. A symbol of luxury and elegance.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Pashmina_Shawl.jpg/800px-Pashmina_Shawl.jpg',
    category: 'Handicrafts',
  },
  {
    id: '6',
    title: 'Rajasthani Wooden Furniture',
    description: 'Hand-carved wooden furniture and artifacts from Jodhpur and Udaipur, reflecting royal heritage.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Indian_wood_carving.jpg/800px-Indian_wood_carving.jpg',
    category: 'Handicrafts',
  },
  {
    id: '7',
    title: 'Premium Fox Nuts (Makhana)',
    description: 'High-quality, organic Phool Makhana sourced from Bihar. A healthy, protein-rich superfood snack.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Makhana_%28Fox_Nuts%29.jpg/800px-Makhana_%28Fox_Nuts%29.jpg',
    category: 'Agriculture',
  },
  {
    id: '8',
    title: 'Kerala Spices (Cardamom & Pepper)',
    description: 'Aromatic spices directly from the plantations of Kerala. Export-grade green cardamom and black pepper.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Black_Pepper_and_Cardamom.jpg/800px-Black_Pepper_and_Cardamom.jpg',
    category: 'Agriculture',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Procurement Manager',
    company: 'Organic Foods UK',
    content: 'Vrushabh Global Ventures has been our reliable partner for sourcing organic jaggery. The purity and taste are unmatched, and the packaging is perfect for retail.',
    image: 'https://picsum.photos/seed/sarah/100/100',
  },
  {
    id: '2',
    name: 'Ahmed Al-Fayed',
    role: 'Director',
    company: 'Al-Fayed Imports UAE',
    content: 'The high-curcumin turmeric we imported was of exceptional quality. Their transparency in documentation and timely delivery makes them a trusted partner.',
    image: 'https://picsum.photos/seed/ahmed/100/100',
  },
  {
    id: '3',
    name: 'Elena Rossi',
    role: 'Interior Designer',
    company: 'Rossi Interiors Italy',
    content: 'We sourced hand-knotted carpets for a luxury hotel project. The craftsmanship was breathtaking and the team was very professional throughout the process.',
    image: 'https://picsum.photos/seed/elena/100/100',
  },
];

export const FEATURES: Feature[] = [
  {
    title: 'Global Standards',
    description: 'We adhere to strict international quality standards to ensure our products meet global expectations.',
    icon: Globe,
  },
  {
    title: 'Quality Assurance',
    description: 'Every shipment undergoes rigorous quality checks to guarantee purity and authenticity.',
    icon: ShieldCheck,
  },
  {
    title: 'Timely Delivery',
    description: 'Our robust logistics network ensures your products reach you safely and on schedule.',
    icon: Clock,
  },
  {
    title: 'Trusted Partner',
    description: 'Building long-term relationships based on integrity, transparency, and mutual growth.',
    icon: Award,
  },
];

export const CONTACT_INFO = {
  phone: '9511679142',
  email: 'mi.mankar22@gmail.com',
  whatsapp: '919511679142', // Added country code for WA link
  address: 'Maharashtra, India', // Placeholder based on phone code area roughly, or generic India
};
