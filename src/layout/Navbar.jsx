
import { useState } from "react";
import { Search, ArrowRight, Menu, X } from "lucide-react";
import { useNavigation } from "../Navigationcontext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { activeItem, setActiveItem } = useNavigation();

  const navItems = [
    { name: "Home", path: "#home" },
    { name: "Projects", path: "#projects" },
    { name: "Services", path: "#services" },
    { name: "About", path: "#about" },
    { name: "Contact", path: "#contact" },
  ];

  const handleNavigation = (name) => {
    setActiveItem(name);
    setMenuOpen(false);
  };

  return (
    <header className="absolute top-0 left-0 z-50 w-full px-5 pt-5 md:px-10 xl:px-14">
      <nav className="relative flex items-center justify-between">
        <a
          href="#home"
          onClick={() => handleNavigation("Home")}
          className="flex shrink-0 items-center gap-3"
        >
          <span className="text-3xl font-black tracking-tighter text-black">
            AMAN ESTATE
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-white/40 bg-white/55 p-1.5 shadow-sm backdrop-blur-xl lg:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.path}
              onClick={() => handleNavigation(item.name)}
              className={`rounded-full px-5 py-3 text-xs transition-all duration-300 ${
                activeItem === item.name
                  ? "bg-[#292929] text-white"
                  : "text-black hover:bg-white/60"
              }`}
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <button
            aria-label="Search"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/50 backdrop-blur-md transition hover:bg-white"
          >
            <Search size={19} strokeWidth={1.5} />
          </button>

          <a
            href="#contact"
            onClick={() => handleNavigation("Contact")}
            className="flex items-center gap-5 rounded-full bg-[#292929] py-1.5 pl-6 pr-1.5 text-xs text-white transition-colors hover:bg-black"
          >
            <span>Start a Project</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black">
              <ArrowRight size={19} />
            </span>
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/70 backdrop-blur-xl lg:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {menuOpen && (
          <div className="absolute right-0 top-16 w-full max-w-sm rounded-3xl border border-white/60 bg-white/90 p-5 shadow-xl backdrop-blur-2xl lg:hidden">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.path}
                  onClick={() => handleNavigation(item.name)}
                  className={`rounded-xl px-5 py-3 text-sm transition ${
                    activeItem === item.name
                      ? "bg-[#292929] text-white"
                      : "text-black hover:bg-black/5"
                  }`}
                >
                  {item.name}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => handleNavigation("Contact")}
                className="mt-2 flex items-center justify-between rounded-full bg-[#292929] px-5 py-3 text-sm text-white"
              >
                Start a Project
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
