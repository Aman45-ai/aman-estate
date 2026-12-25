
import { useState } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";

import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";

const categories = [
  "All Projects",
  "Residential",
  "Commercial",
  "Hospitality",
  "Landscape",
];

const projects = [
  {
    id: 1,
    title: "The Horizon Residence",
    category: "Residential",
    location: "Mountain Valley",
    image: project1,
  },
  {
    id: 2,
    title: "Velora Villa",
    category: "Hospitality",
    location: "Urban Retreat",
    image: project2,
  },
  {
    id: 3,
    title: "Elmwood Offices",
    category: "Commercial",
    location: "City Center",
    image: project3,
  },
];

const FeaturedProjects = () => {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section id="projects" className="
      relative overflow-hidden
      bg-[#211F1B] text-white
      px-[5%] md:px-[6%]
      py-20 md:py-28
    ">


      <div className="
        absolute inset-0 pointer-events-none opacity-[0.06]
        bg-[radial-gradient(ellipse_at_70%_40%,#ffffff_0%,transparent_55%)]
      " />

      <div className="relative z-10">

 
        <div className="
          flex flex-col xl:flex-row
          xl:items-end justify-between
          gap-8 mb-12
        ">

          <div>
            <div className="flex items-center gap-5 mb-5">
              <span className="
                text-[11px] tracking-[0.3em]
                uppercase text-[#C2A58A]
              ">
                Selected Work
              </span>

              <span className="w-14 h-px bg-[#C2A58A]/50" />
            </div>

            <h2 className="
              font-serif
              text-[clamp(2.8rem,5vw,5rem)]
              leading-[0.95] tracking-[-0.04em]
            ">
              Featured
              <br />
              Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`
                  rounded-full border px-4 py-2.5
                  text-[11px] md:text-xs
                  transition-all duration-300
                  ${
                    activeCategory === category
                      ? "bg-[#F5F0E8] text-[#29231e] border-[#F5F0E8]"
                      : "border-white/25 text-white hover:bg-white/10"
                  }
                `}
              >
                {category}
              </button>
            ))}
          </div>

        </div>

        <div className="
          grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3
          gap-5
        ">

          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="
                group overflow-hidden rounded-xl
                bg-[#F5F0E8] text-[#29231e]
                border border-white/10
              "
            >

              <div className="
                relative h-60 md:h-70
                overflow-hidden
              ">
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full h-full object-cover
                    transition-transform duration-700
                    group-hover:scale-105
                  "
                />

                <span className="
                  absolute top-4 left-4
                  px-3 py-1.5 rounded-full
                  bg-white/80 backdrop-blur-md
                  text-[10px] uppercase tracking-wider
                ">
                  {project.category}
                </span>
              </div>

              <div className="
                flex items-center justify-between
                gap-3 p-4 md:p-5
              ">
                <div>
                  <h3 className="font-serif text-lg md:text-xl">
                    {project.title}
                  </h3>

                  <p className="text-xs text-[#766b60] mt-1">
                    {project.category} · {project.location}
                  </p>
                </div>

                <a
                  href={`/projects/${project.id}`}
                  aria-label={`View ${project.title}`}
                  className="
                    shrink-0 w-10 h-10 rounded-full
                    border border-[#765039]/50
                    flex items-center justify-center
                    group-hover:bg-[#292929]
                    group-hover:text-white
                    transition-all duration-300
                  "
                >
                  <ArrowUpRight size={19} />
                </a>
              </div>

            </article>
          ))}

        </div>

        <div className="
          flex items-center justify-between
          mt-10 pt-6 border-t border-white/15
        ">

          <a
            href="/projects"
            className="
              group flex items-center gap-3
              text-sm text-white
              border-b border-white/40 pb-2
            "
          >
            View All Projects

            <ArrowUpRight
              size={17}
              className="
                transition-transform
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            />
          </a>

          <div className="flex items-center gap-3">
            <button
              aria-label="Previous projects"
              disabled
              className="
                w-10 h-10 rounded-full
                border border-white/30
                flex items-center justify-center
                text-white/50
                cursor-not-allowed
              "
            >
              <ArrowLeft size={17} />
            </button>

            <button
              aria-label="Next projects"
              className="
                w-10 h-10 rounded-full
                border border-white/50
                flex items-center justify-center
                hover:bg-white hover:text-black
                transition-all duration-300
              "
            >
              <ArrowRight size={17} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default FeaturedProjects