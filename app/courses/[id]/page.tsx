import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Toast from '@/components/Toast';
import CourseDetail from '@/components/CourseDetail';

export default function Page({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  return (
    <>
      <Header />
      <CourseDetail id={Number.isFinite(id) ? id : 0} />
      <Footer />
      <Toast />
    </>
  );
}
