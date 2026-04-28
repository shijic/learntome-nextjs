import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Toast from '@/components/Toast';
import MyAccount from '@/components/MyAccount';

export const metadata: Metadata = {
  title: 'My Account — Learntome',
  description: 'Track your progress, earn certificates, redeem points, and manage invoices in one place.',
};

export default function Page() {
  return (
    <>
      <Header />
      <MyAccount />
      <Footer />
      <Toast />
    </>
  );
}
