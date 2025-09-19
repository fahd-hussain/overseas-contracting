import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Machinery from "@/components/Machinery";
import SupportEquipment from "@/components/SupportEquipment";
import Projects from "@/components/Projects";
import Clients from "@/components/Clients";
import Specializations from "@/components/Specializations";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Machinery />
        <SupportEquipment />
        <Specializations />
        <Projects />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
