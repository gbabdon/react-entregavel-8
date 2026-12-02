import { NavLink } from "react-router-dom";
import useTheme from "../hooks/useTheme";

function classeLink({ isActive }) {
  return isActive
    ? "text-white font-bold border-b-2 border-white"
    : "text-blue-200 hover:text-white";
}

export default function Header() {
  const { tema, alternarTema } = useTheme();

  return (
    <header className="bg-blue-600 dark:bg-blue-900 shadow">
      <div className="max-w-4xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span className="text-white text-xl font-bold">GitHub Explorer</span>

        <nav className="flex flex-wrap justify-center items-center gap-4">
          <NavLink to="/" end className={classeLink}>
            Home
          </NavLink>
          <NavLink to="/buscar" className={classeLink}>
            Buscar
          </NavLink>
          <NavLink to="/sobre" className={classeLink}>
            Sobre
          </NavLink>
          <button
            onClick={alternarTema}
            className="bg-white/20 hover:bg-white/30 text-white text-sm px-3 py-1 rounded"
          >
            {tema === "claro" ? "Tema escuro" : "Tema claro"}
          </button>
        </nav>
      </div>
    </header>
  );
}
