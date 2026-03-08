import ScrollProgress from '@/components/ScrollProgress';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import BookingForm from '@/components/BookingForm';
import FloatingButtons from '@/components/FloatingButtons';
import Footer from '@/components/Footer';

const Index = () => (
  <>
    <ScrollProgress />
    <Navbar />
    <Hero />
    <Services />
    <Stats />
    <Gallery />
    <BeforeAfterSlider />
    <Testimonials />
    <FAQ />
    <BookingForm />
    <Footer />
    <FloatingButtons />
  </>
);

export default Index;