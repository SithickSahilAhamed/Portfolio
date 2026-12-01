import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Work from './components/Work';
import About from './components/About';
import Education from './components/Education';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-blue-700 focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="content" tabIndex={-1}>
        <Hero />
        <Work />
        <About />
        <Education />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
