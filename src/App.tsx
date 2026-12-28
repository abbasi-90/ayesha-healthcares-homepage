import Header from "./components/Header";
import { Hero, QuickCards } from "./components/Hero";
import { Band, Contact, Impact, Mission, PromiseSlider, Services, Spotlight, WhyUs } from "./components/Sections";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <QuickCards />
        <Mission />
        <Spotlight />
        <Impact />
        <Band />
        <Services />
        <WhyUs />
        <PromiseSlider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
