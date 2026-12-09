import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import { About, Experience, Education, Projects } from "./components/Sections.jsx";
import Contact from "./components/Contact.jsx";
import { profile } from "./data.js";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </main>
      <footer className="mx-auto w-[min(1040px,100%-40px)] border-t border-line pb-10 pt-7 text-sm text-muted">
        <p>&copy; {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </>
  );
}
