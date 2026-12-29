import CustomCursor from "./components/CustomCursor";
import Analytics from "./components/Analytics";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  return (
    <main className="bg-background">
      <a
        href="#page-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:bg-primary focus:px-4 focus:py-3 focus:text-background"
      >
        Skip to content
      </a>
      <Analytics />
      <CustomCursor />
      <Navigation />
      <div id="page-content">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Skills />
        <Contact />
      </div>
      <footer className="border-t border-border px-6 py-10 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Benson Mwanake. All rights reserved.</p>
        <a className="mt-3 inline-block hover:text-primary focus-visible:outline focus-visible:outline-primary" href="#home">
          Back to top ↑
        </a>
      </footer>
    </main>
  );
}

export default App;
