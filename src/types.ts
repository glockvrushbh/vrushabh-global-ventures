import { LucideIcon } from 'lucide-react';

export interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  category: 'Agriculture' | 'Handicrafts';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}
