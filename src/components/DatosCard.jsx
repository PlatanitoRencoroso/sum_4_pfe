import './DatosCard.css';

/**
 * Componente tarjeta que muestra información resumida de un personaje.
 * Incluye imagen, nombre, edad, descripción, género y botón "Ver más".
 * @param {Object} character - Datos del personaje
 * @param {Function} onViewMore - Callback al hacer clic en "Ver más"
 * @param {boolean} isFavorite - Si el personaje está en favoritos
 * @param {Function} onToggleFavorite - Callback para agregar/quitar de favoritos
 */
export default function DatosCard({ character, onViewMore, isFavorite, onToggleFavorite }) {
  return (
    <div className="datos-card">
      <div className="datos-card-image-wrapper">
        <img
          className="datos-card-image"
          src={character.image_url}
          alt={character.name}
          loading="lazy"
          onError={(e) => {
            e.target.src = '/placeholder.svg';
          }}
        />
        <div className="datos-card-overlay">
          <button
            className={`datos-card-fav-btn ${isFavorite ? 'is-favorite' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              if (isFavorite) {
                if (window.confirm(`¿Quitar "${character.name}" de favoritos? Se eliminará su nota personal si tiene una.`)) {
                  onToggleFavorite(character);
                }
              } else {
                onToggleFavorite(character);
              }
            }}
            aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          >
            {isFavorite ? '★' : '☆'}
          </button>
        </div>
      </div>
      <div className="datos-card-body">
        <h3 className="datos-card-name">{character.name}</h3>
        <div className="datos-card-meta">
          <span className="datos-card-tag">Edad: {character.age || 'N/A'}</span>
          <span className="datos-card-tag">{character.gender || 'N/A'}</span>
        </div>
        <p className="datos-card-description">
          {character.description
            ? character.description.length > 100
              ? character.description.substring(0, 100) + '...'
              : character.description
            : 'Sin descripción disponible'}
        </p>
        <button
          className="datos-card-btn"
          onClick={() => onViewMore(character._id)}
        >
          Ver más
        </button>
      </div>
    </div>
  );
}
