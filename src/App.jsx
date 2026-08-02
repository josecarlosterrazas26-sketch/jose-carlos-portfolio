import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Teaching from "./components/Teaching";
import OtherSkills from "./components/OtherSkills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";


function App() {


  return (

    <>

      <Navbar />


      <main>


        <section id="inicio">
          <Hero />
        </section>


        <About />


        <Experience />


        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Teaching />
        <OtherSkills />
        <Contact />
        <Footer />
        <WhatsAppButton />


      </main>


    </>

  )

}


export default App;