import type { Metadata } from 'next';
import { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Toast from '@/components/Toast';
import CoursesPage from '@/components/CoursesPage';

export const metadata: Metadata = {
  title: 'Courses — Learntome',
  description: 'Browse 12,000+ courses across design, development, business, marketing, photography, and more — all from working creators.',
};

export default function Page() {
  return (
    <>
      <Header />
      <Suspense fallback={null}>
        <CoursesPage />
      </Suspense>
      <Footer />
      <Toast />
    </>
  );
}
