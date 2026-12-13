
import { NavbarData } from "../data/Navbar";
import { NavLink } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="w-full min-h-[60px] flex justify-center items-center p-4 bg-white border-b border-slate-200 gap-x-5 dark:bg-slate-900 dark:border-slate-800">
      {NavbarData.map((link, idx) => (
        <NavLink
          key={idx}
          to={link.path}
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 font-semibold text-lg"
              : "text-slate-700 font-medium text-lg dark:text-slate-200"
          }
        >
          {link.title}
        </NavLink>
      ))}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        className="ml-2 rounded-full border border-slate-300 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </div>
  );
};

export default Navbar;
