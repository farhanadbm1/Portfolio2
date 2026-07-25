import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Education } from './components/sections/Education';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      
      <footer className="py-8 border-t border-white/10 text-center">
        <div className="container mx-auto px-6">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Farhana Jesmin. Designed & Built with intent.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
