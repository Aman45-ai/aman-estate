
import { NavigationProvider } from "../Navigationcontext";
import Hero from "./Hero";
import HeroBottom from "./Herobottom"
import About from "./About";
import FeaturedProjects from "./FeaturedProjects";
import Process from "./Process";
import Services from "./Services";
import Contact from "./Contact";
import Footer from "./Footer";

const Home = () => {
  return (
    <NavigationProvider>
      <main className="w-full overflow-x-hidden">
        <div className="relative">
          <Hero />

          <div className="relative z-30 -translate-y-20">
            <HeroBottom />
          </div>
        </div>

        <div className="-mt-40">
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
