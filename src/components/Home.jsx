
import { NavigationProvider } from "../Navigationcontext";
import Hero from "../components/Hero";
import HeroBottom from "../components/HeroBottom";
import About from "../components/About";
import FeaturedProjects from "../components/FeaturedProjects";
import Process from "../components/Process";
import Services from "./Services";
import Contact from "../components/Contact";
import Footer from "./Footer";

const Home = () => {
  return (
    <NavigationProvider>
      <main className="w-full overflow-x-hidden">
        <div className="relative">
          <Hero />

          <div className="relative z-30 translate-y-40">
            <HeroBottom />
          </div>
        </div>

        <div className="mt-20">
          <About />
        </div>
        <Services />
        <FeaturedProjects />
        <Process />
        <Contact />
        <Footer />
      </main>
    </NavigationProvider>
  );
};

export default Home;
