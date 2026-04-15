import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Boldrew from './components/Boldrew';
import Realisations from './components/Realisations';
import Apropos from './components/Apropos';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Floating CTA
function FloatingCTA() {
  return (
    <a
      href="#contact"
      className="fixed bottom-6 right-6 z-50 bg-amber-500 hover:bg-amber-400 text-white font-bold py-3 px-5 rounded-full shadow-2xl flex items-center gap-2 transition-all duration-300 hover:scale-105 text-sm"
    >
      <span className="text-lg">📞</span>
      <span className="hidden sm:inline">Devis gratuit</span>
    </a>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Boldrew />
      <Realisations />
      <Apropos />
      <Contact />
      <Footer />
      <FloatingCTA />
    </div>
  );
}
