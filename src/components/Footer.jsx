
import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  const footerLinks = [
    { name: "Home", path: "#home" },
    { name: "About", path: "#about" },
    { name: "Services", path: "#services" },
    { name: "Projects", path: "#projects" },
    { name: "Contact", path: "#contact" },
  ];

  return (
    <footer className="bg-[#242420] px-[5%] pt-20 text-white md:px-[6%] md:pt-28">
      <div className="mx-auto max-w-[1600px]">

        <div className="flex flex-col justify-between gap-10 border-b border-white/15 pb-16 md:flex-row md:items-end">
          <div>
            <span className="mb-5 block text-[10px] uppercase tracking-[0.3em] text-[#C1A58A]">
              Let's Build Something Together
            </span>

            <h2 className="font-serif text-5xl leading-[1.05] md:text-7xl lg:text-8xl">
              Have a Vision?
              <br />
              <span className="italic text-[#C1A58A]">
                Let's Create It.
              </span>
            </h2>
          </div>

          <a
            href="#contact"
            className="group flex w-fit items-center gap-5 rounded-full bg-white py-2 pl-7 pr-2 text-sm text-[#242420] transition hover:bg-[#C1A58A]"
          >
            Start a Project

            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#242420] text-white transition-transform group-hover:rotate-45">
              <ArrowUpRight size={19} />
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-12 border-b border-white/15 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">

          <div>
            <a
              href="#home"
              className="font-sans text-3xl font-black tracking-tighter"
            >
              AMAN ESTATE
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/50">
              Creating timeless spaces through thoughtful architecture,
              meaningful design and attention to every detail.
            </p>
          </div>

          <div>
            <h3 className="mb-6 text-[10px] uppercase tracking-[0.25em] text-[#C1A58A]">
              Explore
            </h3>

            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.path}
                    className="group flex w-fit items-center gap-2 text-sm text-white/65 transition hover:text-white"
                  >
                    {link.name}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-[10px] uppercase tracking-[0.25em] text-[#C1A58A]">
              Our Services
            </h3>

            <ul className="space-y-4 text-sm text-white/65">
              <li>Architecture</li>
              <li>Interior Design</li>
              <li>Landscape Design</li>
              <li>Space Planning</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-[10px] uppercase tracking-[0.25em] text-[#C1A58A]">
              Get In Touch
            </h3>

            <div className="space-y-5 text-sm text-white/65">
              <a
                href="mailto:hello@amanestate.com"
                className="block transition hover:text-white"
              >
                hello@amanestate.com
              </a>

              <a
                href="tel:+910000000000"
                className="block transition hover:text-white"
              >
                +91 00000 00000
              </a>

              <p>India</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 py-7 text-[10px] uppercase tracking-[0.15em] text-white/40 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} AMAN ESTATE. All Rights Reserved.
          </p>

          <a href="#home" className="w-fit transition hover:text-white">
            Back To Top ↑
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
