import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Expertise from "@/components/Expertise";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Approach from "@/components/Approach";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Expertise />
        <Experience />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </>
  );
}