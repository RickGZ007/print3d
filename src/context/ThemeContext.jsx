// ─────────────────────────────────────────────────────────────────────────────
// src/context/ThemeContext.jsx — alternância entre tema claro e escuro
//
// Aplica a classe "light" ou "dark" no <html>.
// O index.css define os tokens de cor para cada tema.
// A preferência fica salva no localStorage.
// ─────────────────────────────────────────────────────────────────────────────
import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);
export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }) {
  // TEMA CLARO DESABILITADO POR ENQUANTO — foco no escuro (segue o brand manual).
  // Para reativar o tema claro no futuro: troque a linha abaixo de volta para
  // useState(() => localStorage.getItem("theme") || "dark") e reative o botão na Navbar.
  const [theme, setTheme] = useState("dark");
  const TEMA_CLARO_ATIVO = false; // mude para true no futuro para reativar a alternância

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    if (!TEMA_CLARO_ATIVO) return; // trava a alternância enquanto o claro está desabilitado
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, temaClaroCurativo: TEMA_CLARO_ATIVO }}>
      {children}
    </ThemeContext.Provider>
  );
}
