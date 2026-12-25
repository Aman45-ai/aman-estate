import { ArrowRight, Play } from "lucide-react";
import Navbar from "../layout/Navbar";
import heroImage from "../assets/heroImage.webp";
import Sidebar from "../layout/Sidebar";

const Hero = () => {
  return (
    <section
      className="relative min-h-screen w-full overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="absolute inset-0 bg-linear-to-r from-[#f6eee4]/30 via-transparent to-black/10" />

      <Navbar />
      <Sidebar />

      <div
        className="
          relative z-10 min-h-screen flex items-center
          pl-[clamp(1.5rem,10.5vw,15rem)]
          pr-[clamp(1.5rem,5vw,5rem)]
          pt-[clamp(7rem,12vh,10rem)]
          pb-[clamp(8rem,15vh,12rem)]
        "
      >
        <div className="max-w-[clamp(22rem,48vw,55rem)]">
          <div className="flex flex-wrap items-center gap-[clamp(0.5rem,1vw,1rem)] mb-[clamp(1rem,2vh,1.5rem)]">
            <span className="text-[clamp(0.55rem,0.75vw,0.75rem)] tracking-[0.3em] uppercase font-medium text-[#302c28]">
              Architecture
            </span>

            <span className="w-[clamp(1rem,2vw,1.75rem)] h-px bg-[#514a42]" />

            <span className="text-[clamp(0.55rem,0.75vw,0.75rem)] tracking-[0.3em] uppercase font-medium text-[#302c28]">
              Interiors
            </span>

            <span className="w-[clamp(1rem,2vw,1.75rem)] h-px bg-[#514a42]" />

            <span className="text-[clamp(0.55rem,0.75vw,0.75rem)] tracking-[0.3em] uppercase font-medium text-[#302c28]">
              Landscapes
            </span>
          </div>

          <h1
            className="
              font-serif
              text-[clamp(4rem,7.5vw,7.5rem)]
              leading-[0.88]
              tracking-[-0.055em]
              text-[#191713]
            "
          >
            Spaces
            <br />
            That <span className="text-[#765039]">Inspire</span>
          </h1>

          <p
            className="
            mt-[clamp(1rem,2vh,1.5rem)]
            max-w-[clamp(18rem,28vw,28rem)]
            text-[clamp(0.8rem,1vw,1rem)]
            leading-[1.55]
            text-[#37332e]
          "
          >
            We design meaningful spaces that blend architecture, nature and
            modern living.
          </p>

          <div
            className="
            mt-[clamp(1.25rem,2.5vh,2rem)]
            flex flex-wrap items-center
            gap-[clamp(1rem,2vw,1.75rem)]
          "
          >
            <a
              href="/projects"
              className="
                group flex items-center
                gap-[clamp(1rem,1.5vw,1.5rem)]
                rounded-full bg-[#292929]
                px-[clamp(1.25rem,2vw,1.75rem)]
                py-[clamp(0.75rem,1vw,1rem)]
                text-[clamp(0.75rem,0.9vw,0.9rem)]
                text-white transition-all duration-300
                hover:bg-black hover:shadow-xl
              "
            >
              Explore Our Work
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <button className="group flex items-center gap-3 text-[clamp(0.75rem,0.9vw,0.9rem)] text-[#211f1b]">
              <span
                className="
                flex
                h-[clamp(2.5rem,3.5vw,3.25rem)]
                w-[clamp(2.5rem,3.5vw,3.25rem)]
                items-center justify-center
                rounded-full border border-[#292929]
                transition-all duration-300
                group-hover:bg-[#292929]
                group-hover:text-white
              "
              >
                <Play size={15} fill="currentColor" />
              </span>

              <span>Watch Showreel</span>
            </button>
          </div>
        </div>
      </div>

      <div
        className="
        absolute right-[clamp(1.5rem,4vw,4rem)]
        top-[25%] z-10 hidden
        border-l border-[#292929]/50
        pl-[clamp(0.75rem,1vw,1rem)]
        lg:block
      "
      >
        <div className="flex flex-col gap-[clamp(0.4rem,0.7vh,0.65rem)] text-[clamp(0.6rem,0.7vw,0.75rem)] uppercase tracking-wide text-[#292929]">
          <span>Modern</span>
          <span>Sustainable</span>
          <span>Functional</span>
          <span>Timeless</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
