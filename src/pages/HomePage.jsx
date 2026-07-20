import { useState } from 'react';
import { useCharacters } from '../hooks/useDatos';
import DatosGrid from '../components/DatosGrid';
import FavoritesList from '../components/FavoritesList';
import Spinner from '../components/Spinner';
import './HomePage.css';

/**
 * Página principal que muestra el listado de personajes y la sección de favoritos.
 * @param {Function} onNavigate - Función para navegar a otras vistas
 * @param {Array} favorites - Lista de personajes favoritos
 * @param {Object} notes - Mapa de notas personales
 * @param {Function} onToggleFavorite - Callback para gestionar favoritos
 * @param {Function} onEditNote - Callback para editar nota
 * @param {Function} onDeleteNote - Callback para eliminar nota
 */
export default function HomePage({
  onNavigate,
  favorites,
  notes,
  onToggleFavorite,
  onEditNote,
  onDeleteNote
}) {
  // Página actual de la API
  const [page, setPage] = useState(1);
  // Pestaña activa: 'all' para todos, 'favorites' para favoritos
  const [activeTab, setActiveTab] = useState('all');

  const { characters, loading, error, totalPages } = useCharacters(page, 12);

  // IDs de los personajes favoritos para marcar en las tarjetas
  const favoriteIds = favorites.map(f => f._id);

  // Maneja la navegación a la vista de detalle
  const handleViewMore = (id) => {
    onNavigate('detail', id);
  };

  // Alterna entre pestañas
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  if (loading) return <Spinner />;

  if (error) {
    return (
      <div className="home-error">
        <div className="home-error-icon">⚠</div>
        <h2>Error al cargar personajes</h2>
        <p>{error}</p>
        <button className="home-error-retry" onClick={() => window.location.reload()}>
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Pestañas de navegación */}
      <div className="home-tabs">
        <button
          className={`home-tab ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => handleTabChange('all')}
        >
          Personajes
        </button>
        <button
          className={`home-tab ${activeTab === 'favorites' ? 'active' : ''}`}
          onClick={() => handleTabChange('favorites')}
        >
          ★ Favoritos ({favorites.length})
        </button>
      </div>

      {/* Contenido según pestaña activa */}
      {activeTab === 'all' ? (
        <>
          <DatosGrid
            characters={characters}
            onViewMore={handleViewMore}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
          />
          {/* Paginación */}
          {totalPages > 1 && (
            <div className="home-pagination">
              <button
                className="home-page-btn"
                disabled={page <= 1}
                onClick={() => setPage(p => p - 1)}
              >
                ← Anterior
              </button>
              <span className="home-page-info">
                Página {page} de {totalPages}
              </span>
              <button
                className="home-page-btn"
                disabled={page >= totalPages}
                onClick={() => setPage(p => p + 1)}
              >
                Siguiente →
              </button>
            </div>
          )}
        </>
      ) : (
        <FavoritesList
          favorites={favorites}
          notes={notes}
          onRemoveFavorite={(id) => onToggleFavorite({ _id: id })}
          onViewMore={handleViewMore}
          onEditNote={onEditNote}
          onDeleteNote={onDeleteNote}
        />
      )}
    </div>
  );
}
