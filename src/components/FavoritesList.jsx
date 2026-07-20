import './FavoritesList.css';

/**
 * Componente que muestra la lista de personajes favoritos del usuario.
 * Permite ver favoritos, notas personales y eliminar de favoritos.
 * @param {Array} favorites - Lista de personajes favoritos
 * @param {Object} notes - Mapa de notas personales { characterId: noteText }
 * @param {Function} onRemoveFavorite - Callback para quitar un favorito
 * @param {Function} onViewMore - Callback para ver detalle de un personaje
 * @param {Function} onEditNote - Callback para editar nota
 * @param {Function} onDeleteNote - Callback para eliminar nota
 */
export default function FavoritesList({
  favorites,
  notes,
  onRemoveFavorite,
  onViewMore
}) {
  if (!favorites || favorites.length === 0) {
    return (
      <div className="favorites-empty">
        <div className="favorites-empty-icon">☆</div>
        <h3>Sin favoritos aún</h3>
        <p>Agrega personajes a tu sección de favoritos desde la lista principal.</p>
      </div>
    );
  }

  return (
    <div className="favorites-container">
      <div className="favorites-header">
        <h2 className="favorites-title">Mis Favoritos</h2>
        <span className="favorites-count">{favorites.length} personaje{favorites.length !== 1 ? 's' : ''}</span>
      </div>
      <div className="favorites-grid">
        {favorites.map(character => (
          <div key={character._id} className="favorites-card">
            <div className="favorites-card-image-wrapper">
              <img
                className="favorites-card-image"
                src={character.image_url}
                alt={character.name}
                loading="lazy"
                onError={(e) => {
                  e.target.src = '/placeholder.svg';
                }}
              />
            </div>
            <div className="favorites-card-body">
              <h3 className="favorites-card-name">{character.name}</h3>
              <p className="favorites-card-info">
                {character.gender || 'N/A'} · {character.nationality || 'N/A'}
              </p>
              {notes[character._id] && (
                <div className="favorites-card-note">
                  <span className="favorites-card-note-label">Nota:</span>
                  <p className="favorites-card-note-text">{notes[character._id]}</p>
                </div>
              )}
              <div className="favorites-card-actions">
                <button
                  className="favorites-card-btn-view"
                  onClick={() => onViewMore(character._id)}
                >
                  Ver detalle
                </button>
                <button
                  className="favorites-card-btn-remove"
                  onClick={() => {
                    const hasNote = !!notes[character._id];
                    const msg = hasNote
                      ? `"${character.name}" tiene una nota personal que también será eliminada. ¿Quitar de favoritos?`
                      : `¿Quitar "${character.name}" de favoritos?`;
                    if (window.confirm(msg)) {
                      onRemoveFavorite(character._id);
                    }
                  }}
                >
                  ✕ Quitar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
