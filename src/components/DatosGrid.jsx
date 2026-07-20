import DatosCard from './DatosCard';
import './DatosGrid.css';

/**
 * Componente de cuadrícula responsiva que muestra tarjetas de personajes.
 * @param {Array} characters - Lista de personajes a mostrar
 * @param {Function} onViewMore - Callback para ver detalle de un personaje
 * @param {Array} favoriteIds - IDs de los personajes en favoritos
 * @param {Function} onToggleFavorite - Callback para gestionar favoritos
 */
export default function DatosGrid({ characters, onViewMore, favoriteIds, onToggleFavorite }) {
  if (!characters || characters.length === 0) {
    return (
      <div className="datos-grid-empty">
        <p>No se encontraron personajes.</p>
      </div>
    );
  }

  return (
    <div className="datos-grid">
      {characters.map(character => (
        <DatosCard
          key={character._id}
          character={character}
          onViewMore={onViewMore}
          isFavorite={favoriteIds.includes(character._id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
