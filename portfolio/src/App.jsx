import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Volunteering from "./components/Volunteering";
import Contact from "./components/Contact";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Education />
      <Skills />
      <Projects />
      <Timeline />
      <Volunteering />
      <Contact />
    </div>
  );
}

export default App;
