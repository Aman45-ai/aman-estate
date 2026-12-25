
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Sofa,
  Trees,
} from "lucide-react";

import aboutVilla from "../assets/aboutVilla.jpg";

const About = () => {
  const services = [
    {
      icon: Building2,
      title: "Architecture",
      description: "Enduring structures that blend form, function and nature.",
    },
    {
      icon: Sofa,
      title: "Interior Design",
      description: "Tailored interiors that reflect your lifestyle and vision.",
    },
    {
      icon: Trees,
      title: "Landscape Design",
      description: "Natural, sustainable spaces that bring life outdoors.",
    },
  ];

  return (
    <section  id="about" className="bg-[#F5F0E8] px-[5%] md:px-[6%] py-20 md:py-28">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 mb-14">

        <div>
          <div className="flex items-center gap-5 mb-7">
            <span className="text-[11px] tracking-[0.3em] uppercase text-[#765039]">
              About Us
            </span>
            <span className="w-14 h-px bg-[#765039]/50" />
          </div>

          <h2 className="
            font-serif text-[#211e19]
            text-[clamp(2.8rem,5vw,5.2rem)]
            leading-[0.98] tracking-[-0.045em]
          ">
            Designing Spaces
            <br />
            for a <span className="italic text-[#765039]">Better Way</span>
            <br />
            of Living.
          </h2>
        </div>

        <div className="flex flex-col justify-center lg:pl-10">
          <p className="
            max-w-md text-[#514a42]
            text-sm md:text-base leading-[1.9]
          ">
            We are a multidisciplinary design studio creating
            architecture and interiors that are thoughtful,
            functional and deeply human.
          </p>

          <a
            href="/about"
            className="group flex items-center gap-4 mt-7 w-fit"
          >
            <span className="
              w-11 h-11 rounded-full
              border border-[#765039]/60
              flex items-center justify-center
              group-hover:bg-[#292929]
              group-hover:text-white
              transition-all duration-300
            ">
              <ArrowRight size={18} />
            </span>

            <span className="text-sm font-medium text-[#292929]">
              More About Us
            </span>
          </a>
        </div>
      </div>


      <div className="
        grid grid-cols-1
        lg:grid-cols-[1.9fr_0.8fr]
        gap-10 lg:gap-12 items-center
      ">

        <div className="
          overflow-hidden rounded-[20px]
          h-70 sm:h-95 lg:h-110
          group
        ">
          <img
            src={aboutVilla}
            alt="Contemporary architectural residence"
            className="
              w-full h-full object-cover
              transition-transform duration-1000
              group-hover:scale-105
            "
          />
        </div>

        <div className="flex flex-col">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <a
                href="/services"
                key={service.title}
                className={`
                  group flex items-center gap-4 py-6
                  border-b border-[#765039]/20
                  ${index === 0 ? "pt-0" : ""}
                `}
              >
                <div className="
                  shrink-0 w-12 h-12 rounded-lg
                  border border-[#765039]/30
                  flex items-center justify-center
                  text-[#765039]
                  group-hover:bg-[#292929]
                  group-hover:text-white
                  transition-all duration-300
                ">
                  <Icon size={22} strokeWidth={1.4} />
                </div>

                <div className="flex-1">
                  <h3 className="
                    font-serif text-xl md:text-2xl
                    text-[#29231e] mb-1
                  ">
                    {service.title}
                  </h3>

                  <p className="
                    text-xs md:text-[13px]
                    leading-relaxed text-[#71675d]
                  ">
                    {service.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={19}
                  className="
                    shrink-0 text-[#765039]
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                    transition-transform duration-300
                  "
                />
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default About;
