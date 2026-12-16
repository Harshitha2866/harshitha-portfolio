
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SocialBar from "./components/SocialBar";
import ScrollTop from "./components/ScrollTop";
import Certifications from "./components/Certifications";

function App() {
  return (
    <>
      <Navbar />
      <SocialBar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Research />
      <Achievements />
      <Certifications />
      <Contact />
      <Footer />
      <ScrollTop />
    </>
  );
}

export default App;
