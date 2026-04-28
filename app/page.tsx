import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import FeaturedCourses from '@/components/FeaturedCourses';
import DualTracks from '@/components/DualTracks';
import Instructors from '@/components/Instructors';
import StatsBand from '@/components/StatsBand';
import Testimonials from '@/components/Testimonials';
import StripeCallout from '@/components/StripeCallout';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import Toast from '@/components/Toast';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories />
        <FeaturedCourses />
        <DualTracks />
        <Instructors />
        <StatsBand />
        <Testimonials />
        <StripeCallout />
        <Newsletter />
      </main>
      <Footer />
      <Toast />
    </>
  );
}
