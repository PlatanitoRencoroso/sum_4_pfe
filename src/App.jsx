import { useState, useEffect, useCallback } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import './App.css';

/**
 * Componente raíz de la aplicación Death Note App.
 * Gestiona la navegación por hash, favoritos y notas en localStorage.
 */
function AppContent() {
  // Estado de navegación: { page: 'home'|'detail', id: string|null }
  const [route, setRoute] = useState({ page: 'home', id: null });

  // Lista de personajes favoritos almacenada en localStorage
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('deathnote-favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Notas personales por personaje, almacenadas en localStorage
  // Estructura: { [characterId]: "texto de la nota" }
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('deathnote-notes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Sincroniza favoritos con localStorage
  useEffect(() => {
    localStorage.setItem('deathnote-favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Sincroniza notas con localStorage
  useEffect(() => {
    localStorage.setItem('deathnote-notes', JSON.stringify(notes));
  }, [notes]);

  // Lee la ruta inicial desde el hash
  useEffect(() => {
    parseHash();
    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  }, []);

  // Parsea el hash de la URL para determinar la página actual
  const parseHash = useCallback(() => {
    const hash = window.location.hash.slice(1) || '/';
    if (hash.startsWith('/detail/')) {
      const id = hash.split('/detail/')[1];
      setRoute({ page: 'detail', id });
    } else {
      setRoute({ page: 'home', id: null });
    }
  }, []);

  // Navega a una página actualizando el hash
  const navigate = useCallback((page, id = null) => {
    if (page === 'detail' && id) {
      window.location.hash = `/detail/${id}`;
    } else {
      window.location.hash = '/';
    }
  }, []);

  // Alterna un personaje entre favorito y no favorito
  const handleToggleFavorite = useCallback((character) => {
    setFavorites(prev => {
      const exists = prev.some(f => f._id === character._id);
      if (exists) {
        // Al quitar de favoritos, también elimina su nota
        setNotes(n => {
          const updated = { ...n };
          delete updated[character._id];
          return updated;
        });
        return prev.filter(f => f._id !== character._id);
      }
      // Agrega solo los datos necesarios del personaje
      return [...prev, {
        _id: character._id,
        name: character.name,
        image_url: character.image_url,
        gender: character.gender,
        nationality: character.nationality
      }];
    });
  }, []);

  // Guarda una nota personal para un personaje favorito
  const handleSaveNote = useCallback((characterId, text) => {
    if (!text || !text.trim()) return;
    setNotes(prev => ({ ...prev, [characterId]: text.trim() }));
  }, []);

  // Elimina la nota personal de un personaje
  const handleDeleteNote = useCallback((characterId) => {
    setNotes(prev => {
      const updated = { ...prev };
      delete updated[characterId];
      return updated;
    });
  }, []);

  return (
    <div className="app">
      {/* Encabezado con logo y toggle de tema */}
      <header className="app-header">
        <div className="app-header-content">
          <button className="app-logo" onClick={() => navigate('home')}>
            <span className="app-logo-icon">📓</span>
            <span className="app-logo-text">Death Note App</span>
          </button>
          <nav className="app-nav">
            <button
              className={`app-nav-link ${route.page === 'home' ? 'active' : ''}`}
              onClick={() => navigate('home')}
            >
              Personajes
            </button>
            <button
              className="app-nav-link"
              onClick={() => navigate('home')}
            >
              ★ Favoritos ({favorites.length})
            </button>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      {/* Contenido principal según la ruta */}
      <main className="app-main">
        {route.page === 'home' ? (
          <HomePage
            onNavigate={navigate}
            favorites={favorites}
            notes={notes}
            onToggleFavorite={handleToggleFavorite}
            onEditNote={handleSaveNote}
            onDeleteNote={handleDeleteNote}
          />
        ) : (
          <DetailPage
            characterId={route.id}
            onNavigate={navigate}
            favorites={favorites}
            notes={notes}
            onToggleFavorite={handleToggleFavorite}
            onSaveNote={handleSaveNote}
            onDeleteNote={handleDeleteNote}
          />
        )}
      </main>

      {/* Pie de página */}
      <footer className="app-footer">
        <p>Death Note App — Datos de la API pública de Death Note</p>
      </footer>
    </div>
  );
}

/**
 * Componente raíz que envuelve la aplicación con el proveedor de tema.
 */
export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
