import Header from './components/Header';
import HeroSection from './components/HeroSection';
import WhyBuffaloSection from './components/WhyBuffaloSection';
import TrainingSection from './components/TrainingSection';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <WhyBuffaloSection />
        <TrainingSection />
        <AboutSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
