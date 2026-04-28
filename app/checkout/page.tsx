import type { Metadata } from 'next';
import CheckoutPage from '@/components/CheckoutPage';
import Toast from '@/components/Toast';

export const metadata: Metadata = {
  title: 'Checkout — Learntome',
  description: 'Review your order and pay securely with Stripe.',
};

export default function Page() {
  return (
    <>
      <CheckoutPage />
      <Toast />
    </>
  );
}
