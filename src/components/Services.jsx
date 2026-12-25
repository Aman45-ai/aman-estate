
import {
  ArrowUpRight,
  Building2,
  Sofa,
  Trees,
  Ruler,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Architecture",
    description:
      "Thoughtfully designed structures that balance timeless aesthetics, functionality and the surrounding environment.",
    icon: Building2,
  },
  {
    number: "02",
    title: "Interior Design",
    description:
      "Beautifully curated interiors that combine materials, textures and light to create meaningful experiences.",
    icon: Sofa,
  },
  {
    number: "03",
    title: "Landscape Design",
    description:
      "Harmonious outdoor environments that connect architecture with nature through thoughtful planning.",
    icon: Trees,
  },
  {
    number: "04",
    title: "Space Planning",
    description:
      "Intelligent spatial solutions that maximise usability, comfort and the potential of every space.",
    icon: Ruler,
  },
];

const Services = () => {
  return (
    <section id="services" className="bg-white px-[5%] py-20 md:px-[6%] md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <div>
            <span className="mb-5 block text-[10px] font-medium uppercase tracking-[0.3em] text-[#8B725B]">
              What We Do
            </span>

            <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight text-[#29251F] md:text-7xl">
              Spaces Designed
              <br />
              <span className="italic text-[#987C60]">
                Around You.
              </span>
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="text-sm leading-7 text-[#71685D]">
              From the first sketch to the final detail, we create
              thoughtfully designed spaces that reflect individuality,
              purpose and timeless elegance.
            </p>

            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-3 border-b border-[#8B725B] pb-2 text-xs font-medium uppercase tracking-widest text-[#29251F] transition-colors hover:text-[#987C60]"
            >
              Discuss Your Project
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 border-t border-[#29251F]/20 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.number}
                className="group border-b border-[#29251F]/20 py-9 sm:px-7 sm:first:pl-0 sm:nth-[2]:border-l sm:nth-[2]:border-[#29251F]/20 xl:border-b-0 xl:border-l xl:border-[#29251F]/20 xl:first:border-l-0 xl:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-widest text-[#987C60]">
                    {service.number}
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#29251F]/20 text-[#514538] transition-all duration-500 group-hover:border-[#29251F] group-hover:bg-[#29251F] group-hover:text-white">
                    <Icon size={21} strokeWidth={1.4} />
                  </span>
                </div>

                <h3 className="mt-12 font-serif text-3xl text-[#29251F] transition-colors duration-300 group-hover:text-[#987C60]">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-20 text-sm leading-7 text-[#71685D]">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  aria-label={`Discuss ${service.title}`}
                  className="mt-7 flex h-10 w-10 items-center justify-center rounded-full border border-[#29251F]/25 text-[#29251F] transition-all duration-300 group-hover:bg-[#29251F] group-hover:text-white"
                >
                  <ArrowUpRight size={18} />
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-[#29251F]/20 pt-6 sm:flex-row sm:items-center">
          <p className="font-serif text-xl italic text-[#514538]">
            Thoughtful design. Meaningful spaces. Lasting impressions.
          </p>

          <span className="text-[10px] uppercase tracking-[0.25em] text-[#8B725B]">
            Designed With Purpose — 2026
          </span>
        </div>
      </div>
    </section>
  );
};

export default Services;
