import { createContext, useContext, useState, useEffect } from 'react';

// Context para gestionar el tema claro/oscuro de la aplicación
const ThemeContext = createContext();

/**
 * Proveedor del contexto de tema.
 * Persiste la selección en localStorage.
 */
export function ThemeProvider({ children }) {
  // Lee el tema guardado en localStorage o usa 'dark' por defecto
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('deathnote-theme');
    return saved || 'dark';
  });

  // Sincroniza el atributo data-theme en el elemento raíz y guarda en localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('deathnote-theme', theme);
  }, [theme]);

  // Alterna entre tema claro y oscuro
  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Hook personalizado para acceder al contexto de tema.
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe usarse dentro de un ThemeProvider');
  }
  return context;
}
