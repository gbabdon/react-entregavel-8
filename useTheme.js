import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

// atalho para não repetir o useContext em todo componente
export default function useTheme() {
  return useContext(ThemeContext);
}
