
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  MoveUpRight,
  Plus,
} from "lucide-react";

import heroImage from "../assets/heroImage.png";

const projects = [
  {
    name: "The Horizon Residence",
    category: "Residential Architecture",
    location: "Mountain Valley",
    image: heroImage,
  },
  {
    name: "Modern Living Estate",
    category: "Luxury Architecture",
    location: "Private Residence",
    image: heroImage,
  },
  {
    name: "The Serenity House",
    category: "Contemporary Design",
    location: "Nature Retreat",
    image: heroImage,
  },
];

const HeroBottom = () => {
  const [activeProject, setActiveProject] = useState(0);

  const project = projects[activeProject];

  const nextProject = () => {
    setActiveProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActiveProject(
      (prev) => (prev - 1 + projects.length) % projects.length
    );
  };

  return (
    <div className="relative z-30 mt-0 mx-auto grid w-[90%] grid-cols-1 gap-4 pb-10 lg:grid-cols-[1.35fr_1fr_1fr]">    
      <div className="
        relative min-h-52.5 overflow-hidden
        rounded-3xl border border-white/40
        shadow-xl group
      ">
        <img
          src={project.image}
          alt={project.name}
          className="
            absolute inset-0 w-full h-full
            object-cover transition-transform
            duration-700 group-hover:scale-105
          "
        />

        <div className="
          absolute inset-0
          bg-linear-to-t
          from-black/85 via-black/20 to-transparent
        " />

        <div className="
          relative z-10 h-full min-h-52.5
          flex flex-col justify-between
          p-5 md:p-6
        ">
          <div className="flex justify-between items-start">
            <span className="
              rounded-full border border-white/40
              bg-white/15 backdrop-blur-md
              px-3 py-1.5 text-[10px]
              tracking-widest uppercase text-white
            ">
              Featured Project
            </span>

            <MoveUpRight size={19} className="text-white" />
          </div>

          <div className="flex justify-between items-end gap-3">
            <div>
              <p className="
                text-[10px] uppercase
                tracking-[0.2em] text-white/70 mb-2
              ">
                {project.category}
              </p>

              <h3 className="
                text-xl md:text-2xl
                font-serif text-white
              ">
                {project.name}
              </h3>

              <p className="mt-1 text-xs text-white/70">
                {project.location}
              </p>
            </div>

            <div className="flex gap-2 shrink-0">
              <button
                onClick={prevProject}
                aria-label="Previous project"
                className="
                  w-9 h-9 rounded-full
                  border border-white/50 text-white
                  flex items-center justify-center
                  hover:bg-white hover:text-black transition
                "
              >
                <ArrowLeft size={16} />
              </button>

              <button
                onClick={nextProject}
                aria-label="Next project"
                className="
                  w-9 h-9 rounded-full
                  bg-white text-black
                  flex items-center justify-center
                  hover:bg-white/80 transition
                "
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="
        rounded-3xl
        border border-white/50
        bg-white/40 backdrop-blur-xl
        shadow-xl p-5 md:p-6
        flex flex-col justify-between
        min-h-52.5
      ">
        <div className="flex justify-between items-center">
          <span className="
            text-[10px] uppercase
            tracking-[0.25em] text-[#302c28]
          ">
            Our Achievements
          </span>

          <Plus size={19} className="text-[#302c28]" />
        </div>

        <div className="grid grid-cols-3 gap-2 mt-6">
          <div>
            <h3 className="
              font-serif
              text-[clamp(1.7rem,2.5vw,2.7rem)]
              text-[#24211d]
            ">
              120<span className="text-[#765039]">+</span>
            </h3>

            <p className="
              text-[9px] md:text-[10px]
              uppercase tracking-wider text-[#514a42]
            ">
              Projects
            </p>
          </div>

          <div className="border-l border-black/15 pl-3">
            <h3 className="
              font-serif
              text-[clamp(1.7rem,2.5vw,2.7rem)]
              text-[#24211d]
            ">
              85<span className="text-[#765039]">+</span>
            </h3>

            <p className="
              text-[9px] md:text-[10px]
              uppercase tracking-wider text-[#514a42]
            ">
              Clients
            </p>
          </div>

          <div className="border-l border-black/15 pl-3">
            <h3 className="
              font-serif
              text-[clamp(1.7rem,2.5vw,2.7rem)]
              text-[#24211d]
            ">
              12
            </h3>

            <p className="
              text-[9px] md:text-[10px]
              uppercase tracking-wider text-[#514a42]
            ">
              Countries
            </p>
          </div>
        </div>

        <p className="text-[10px] text-[#514a42] mt-4">
          Creating spaces that leave a lasting impression.
        </p>
      </div>

      <div className="
        relative overflow-hidden
        rounded-3xl
        bg-[#252522] text-white
        shadow-xl p-5 md:p-6
        flex flex-col justify-between
        min-h-52.5
      ">
        <div className="
          absolute -right-12 -top-16
          w-48 h-48 rounded-full border border-white/10
        " />

        <div className="
          absolute -right-5 -top-9
          w-32 h-32 rounded-full border border-white/10
        " />

        <div className="
          relative z-10 flex justify-between items-center
        ">
          <span className="
            text-[10px] uppercase
            tracking-[0.25em] text-white/60
          ">
            Let's Collaborate
          </span>

          <MoveUpRight size={19} />
        </div>

        <div className="relative z-10 mt-6">
          <h3 className="
            font-serif text-2xl md:text-3xl leading-tight
          ">
            Bring Your Vision
            <br />
            <span className="text-[#c1a58a]">
              To Life.
            </span>
          </h3>

          <p className="text-xs text-white/60 mt-2">
            Let's create something extraordinary together.
          </p>
        </div>

        <a
          href="/contact"
          className="
            relative z-10 mt-5
            flex items-center justify-between
            rounded-full bg-white text-[#252522]
            px-4 py-3 text-xs font-medium
            hover:bg-[#c1a58a] transition-colors
          "
        >
          Start Your Project
          <ArrowRight size={17} />
        </a>
      </div>
    </div>
  );
};

export default HeroBottom;
