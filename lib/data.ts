import type { CartItem } from '@/context/AppContext';

export interface FeaturedCourse extends CartItem {
  cat: string;
  tag?: 'BESTSELLER' | 'NEW';
  rating: string;
  hours: string;
  lessons: string;
  students: string;
  thumbCls: string;
}

export const featuredCourses: FeaturedCourse[] = [
  { id: 'c1', title: 'Complete UI/UX Designer Bootcamp 2026', instr: 'Sarah Reynolds', price: 49, oldPrice: 129, icon: 'UX', thumbCls: 'thumb-1', cat: 'Design', tag: 'BESTSELLER', rating: '4.9', hours: '42h', lessons: '156', students: '24K' },
  { id: 'c2', title: 'Brand Identity Design: Strategy to Style Guide', instr: 'Maya Chen', price: 89, oldPrice: 189, icon: 'BR', thumbCls: 'thumb-2', cat: 'Design', tag: 'NEW', rating: '4.8', hours: '18.5h', lessons: '64', students: '12K' },
  { id: 'c3', title: 'React.js — The Complete 2026 Guide', instr: 'Julia Lin', price: 54, oldPrice: 139, icon: 'RX', thumbCls: 'thumb-3', cat: 'Development', rating: '4.7', hours: '32h', lessons: '142', students: '38K' },
  { id: 'c4', title: 'Python for Data Science Masterclass', instr: 'Marcus Webb', price: 59, oldPrice: 149, icon: 'PY', thumbCls: 'thumb-4', cat: 'Development', tag: 'BESTSELLER', rating: '4.8', hours: '28h', lessons: '98', students: '19K' },
  { id: 'c5', title: 'Logo Design Masterclass: Sketch to Vector', instr: 'James Park', price: 74, oldPrice: 159, icon: 'LG', thumbCls: 'thumb-5', cat: 'Design', rating: '4.9', hours: '14h', lessons: '52', students: '8K' },
  { id: 'c6', title: 'Typography for Designers: Pairing & Hierarchy', instr: 'Elena Rodriguez', price: 59, oldPrice: 129, icon: 'TY', thumbCls: 'thumb-6', cat: 'Design', rating: '4.7', hours: '12h', lessons: '48', students: '6K' },
];

const featuredCourseRailThumbs: Record<string, string> = {
  'thumb-1': 'rt-1',
  'thumb-2': 'rt-2',
  'thumb-3': 'rt-3',
  'thumb-4': 'rt-4',
  'thumb-5': 'rt-5',
  'thumb-6': 'rt-6',
};

export const railThumbFor = (thumbCls: string) => featuredCourseRailThumbs[thumbCls] ?? 'rt-1';

export interface Instructor {
  initials: string;
  name: string;
  role: string;
  students: string;
  rating: string;
  courses: string;
  cls: string;
}

export const instructors: Instructor[] = [
  { initials: 'MC', name: 'Maya Chen', role: 'Senior Brand Designer · 10 yrs', students: '28K', rating: '4.9', courses: '4', cls: 'ia-1' },
  { initials: 'SR', name: 'Sarah Reynolds', role: 'UX Lead · 12 yrs', students: '62K', rating: '4.9', courses: '7', cls: 'ia-2' },
  { initials: 'JL', name: 'Julia Lin', role: 'Staff Engineer · 9 yrs', students: '48K', rating: '4.7', courses: '5', cls: 'ia-3' },
  { initials: 'JP', name: 'James Park', role: 'Logo Designer · 14 yrs', students: '14K', rating: '4.9', courses: '3', cls: 'ia-4' },
  { initials: 'MW', name: 'Marcus Webb', role: 'Data Scientist · 11 yrs', students: '22K', rating: '4.8', courses: '2', cls: 'ia-5' },
  { initials: 'ER', name: 'Elena Rodriguez', role: 'Type Designer · 8 yrs', students: '9K', rating: '4.7', courses: '3', cls: 'ia-6' },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    quote: "I'd taken three brand identity courses before this one. None of them clicked. Maya breaks down strategy → identity in a way that finally made sense — and the style guide template went straight into client work the same week.",
    name: 'Sarah K.',
    role: 'Freelance designer · Berlin',
    initials: 'SK',
  },
  {
    quote: "I made my first $1,000 on Learntome a week after launching. Stripe payouts hit my account daily, and the studio handles all the boring parts so I can focus on filming. The 85% split actually means something here.",
    name: 'David L.',
    role: 'Photography instructor · Austin',
    initials: 'DL',
  },
  {
    quote: "From total beginner to landing my first React role in eleven weeks. Julia's course is the most practical thing I've ever paid for online — and I've paid for a lot.",
    name: 'Priya M.',
    role: 'Junior dev · Bangalore',
    initials: 'PM',
  },
];

export const LOGO_SRC = 'https://leartome.lon1.digitaloceanspaces.com/wp-content/uploads/2026/03/academy-4.png';
