
import {
  Search,
  Pencil,
  Layers3,
  House,
  ArrowRight,
} from "lucide-react";

const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Discover",
      description: "Understand your needs, space and vision.",
      icon: Search,
    },
    {
      number: "02",
      title: "Design",
      description: "Create concepts that reflect your lifestyle.",
      icon: Pencil,
    },
    {
      number: "03",
      title: "Develop",
      description: "Refine and detail every element.",
      icon: Layers3,
    },
    {
      number: "04",
      title: "Deliver",
      description: "Bring the vision to life with precision and care.",
      icon: House,
    },
  ];

  return (
    <section className="
      bg-[#F5F0E8]
      px-[5%] md:px-[6%]
      py-20 md:py-28
    ">
      <div className="
        grid grid-cols-1
        lg:grid-cols-[0.9fr_1.8fr]
        gap-14 lg:gap-16
      ">

        <div>
          <div className="flex items-center gap-5 mb-7">
            <span className="
              text-[11px] uppercase
              tracking-[0.3em] text-[#765039]
            ">
              Our Process
            </span>

            <span className="w-14 h-px bg-[#765039]/50" />
          </div>

          <h2 className="
            font-serif text-[#211e19]
            text-[clamp(2.8rem,4.5vw,4.5rem)]
            leading-[0.98] tracking-[-0.045em]
          ">
            A Thoughtful
            <br />
            Design <span className="italic text-[#765039]">Journey.</span>
          </h2>

          <p className="
            text-sm text-[#71675d]
            leading-relaxed max-w-sm mt-6
          ">
            Every remarkable space begins with an idea.
            Our process transforms that idea into
            something meaningful and lasting.
          </p>

          <a
            href="/about"
            className="
              inline-flex items-center gap-3
              mt-8 text-sm text-[#29231e]
              border-b border-[#765039]/40 pb-2
              group
            "
          >
            Discover Our Approach
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>

        <div className="
          grid grid-cols-2
          lg:grid-cols-4
          gap-x-6 gap-y-10
        ">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative">

                <div className="relative flex items-center mb-8">
                  <div className="
                    relative z-10
                    w-14 h-14 md:w-16 md:h-16
                    rounded-full bg-[#eee5d9]
                    border border-[#765039]/15
                    flex items-center justify-center
                    text-[#29231e]
                    transition-all duration-300
                    hover:bg-[#292929]
                    hover:text-white
                  ">
                    <Icon size={23} strokeWidth={1.4} />
                  </div>

                  {index !== steps.length - 1 && (
                    <div className="
                      hidden lg:block
                      absolute left-16 -right-6
                      h-px bg-[#765039]/30
                    " />
                  )}
                </div>

                <span className="
                  text-[11px] font-medium
                  tracking-widest text-[#765039]
                ">
                  {step.number}
                </span>

                <h3 className="
                  font-serif text-2xl md:text-3xl
                  text-[#29231e] mt-2 mb-2
                ">
                  {step.title}
                </h3>

                <p className="
                  text-xs md:text-sm
                  leading-[1.7] text-[#71675d]
                  max-w-45
                ">
                  {step.description}
                </p>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Process;
