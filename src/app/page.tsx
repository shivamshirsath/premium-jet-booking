import Navbar from '../components/Navbar'; 
import Hero from '../components/Hero'; 
import FeaturedImage from '../components/FeaturedImage'; 
import BookWithEase from '../components/BookWithEase'; 
import StatsBanner from '../components/StatsBanner'; 
import AviationFingertips from '../components/AviationFingertips'; // <--- Import it here
import OurFleet from '../components/OurFleet';
import EmptyLegs from '../components/EmptyLegs';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-neutral-950 text-white selection:bg-[#EAB308] selection:text-neutral-900">
      
      <Navbar />
      <Hero />
      <FeaturedImage />
      <BookWithEase />
      <StatsBanner />
      
      {/* The Compact White Intro Banner */}
      <AviationFingertips />
      
      {/* Next up: The Fleet Grid! */}
      {/* The Interactive Showroom */}
      <OurFleet />

      <EmptyLegs />
      <Footer />
      
    </main>
  );
}