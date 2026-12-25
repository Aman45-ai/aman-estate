
import {
  Home,
  LayoutGrid,
  BriefcaseBusiness,
  Heart,
  MessageSquare,
  Play,
} from "lucide-react";

import { useNavigation } from "../Navigationcontext";
import heroImage from "../assets/heroImage.png";

const Sidebar = () => {
  const { activeItem, setActiveItem } = useNavigation();

  const sidebarItems = [
    { icon: Home, path: "#home", label: "Home" },
    { icon: LayoutGrid, path: "#projects", label: "Projects" },
    { icon: BriefcaseBusiness, path: "#services", label: "Services" },
    { icon: Heart, path: "#about", label: "About" },
    { icon: MessageSquare, path: "#contact", label: "Contact" },
  ];

  return (
    <aside className="absolute left-[clamp(1rem,3.5vw,3.5rem)] top-[20%] z-30 hidden flex-col items-center md:flex">
      <div className="flex flex-col items-center gap-2 rounded-full border border-white/40 bg-white/45 px-3 py-3 shadow-lg backdrop-blur-xl">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.label;

          return (
            <a
              key={item.label}
              href={item.path}
              onClick={() => setActiveItem(item.label)}
              aria-label={item.label}
              title={item.label}
              className={`group flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 ${
                isActive
                  ? "bg-[#292929] text-white shadow-md"
                  : "text-[#292929] hover:bg-white/70"
              }`}
            >
              <Icon
                size={19}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </a>
          );
        })}

        <a
          href="#projects"
          onClick={() => setActiveItem("Projects")}
          aria-label="Featured project"
          className="mt-3 h-12 w-12 overflow-hidden rounded-full border-2 border-white shadow-md"
        >
          <img
            src={heroImage}
            alt="Featured architecture project"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-125"
          />
        </a>

        <button
          aria-label="Watch showreel"
          className="group mt-3 flex flex-col items-center gap-2 text-[#292929]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#292929]/50 transition-all duration-300 group-hover:bg-[#292929] group-hover:text-white">
            <Play size={15} fill="currentColor" />
          </span>

          <span className="text-center text-[10px] font-medium leading-tight">
            Watch
            <br />
            Showreel
          </span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
