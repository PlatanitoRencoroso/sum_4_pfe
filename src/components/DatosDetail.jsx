import { useRef, useState, useEffect } from 'react';
import './DatosDetail.css';

/**
 * Componente de detalle completo de un personaje.
 * Muestra toda la información: imagen, nombre, edad, descripción, género,
 * alias, tipo de sangre, altura, nacionalidad y peso.
 * También permite gestionar favoritos y notas personales.
 * @param {Object} character - Datos completos del personaje
 * @param {boolean} isFavorite - Si el personaje está en favoritos
 * @param {Function} onToggleFavorite - Callback para agregar/quitar favorito
 * @param {string} note - Nota personal del usuario
 * @param {Function} onSaveNote - Callback para guardar nota
 * @param {Function} onDeleteNote - Callback para eliminar nota
 * @param {Function} onBack - Callback para volver atrás
 */
export default function DatosDetail({
  character,
  isFavorite,
  onToggleFavorite,
  note,
  onSaveNote,
  onDeleteNote,
  onBack
}) {
  // Referencia al textarea para obtener su valor actual al guardar
  const noteRef = useRef(null);

  // Estado para mensajes de feedback (guardado/eliminación)
  const [noteMessage, setNoteMessage] = useState(null);

  // Oculta el mensaje después de 3 segundos
  useEffect(() => {
    if (noteMessage) {
      const timer = setTimeout(() => setNoteMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [noteMessage]);

  // Maneja el guardado de nota desde el textarea
  const handleSaveNote = () => {
    const text = noteRef.current ? noteRef.current.value : '';
    onSaveNote(character._id, text);
    setNoteMessage({ type: 'success', text: '✓ Nota guardada' });
  };

  // Maneja la eliminación de nota con confirmación
  const handleDeleteNote = () => {
    if (window.confirm('¿Eliminar esta nota personal?')) {
      onDeleteNote(character._id);
      setNoteMessage({ type: 'info', text: 'Nota eliminada' });
    }
  };

  return (
    <div className="datos-detail">
      <button className="datos-detail-back" onClick={onBack}>
        ← Volver
      </button>

      <div className="datos-detail-content">
        <div className="datos-detail-image-section">
          <img
            className="datos-detail-image"
            src={character.image_url}
            alt={character.name}
            onError={(e) => {
              e.target.src = '/placeholder.svg';
            }}
          />
          <button
            className={`datos-detail-fav-btn ${isFavorite ? 'is-favorite' : ''}`}
            onClick={() => onToggleFavorite(character)}
          >
            {isFavorite ? '★ En Favoritos' : '☆ Agregar a Favoritos'}
          </button>
        </div>

        <div className="datos-detail-info-section">
          <h1 className="datos-detail-name">{character.name}</h1>

          <div className="datos-detail-grid">
            <div className="datos-detail-field">
              <span className="datos-detail-label">Alias</span>
              <span className="datos-detail-value">{character.alias || 'N/A'}</span>
            </div>
            <div className="datos-detail-field">
              <span className="datos-detail-label">Edad</span>
              <span className="datos-detail-value">{character.age || 'N/A'}</span>
            </div>
            <div className="datos-detail-field">
              <span className="datos-detail-label">Género</span>
              <span className="datos-detail-value">{character.gender || 'N/A'}</span>
            </div>
            <div className="datos-detail-field">
              <span className="datos-detail-label">Tipo de Sangre</span>
              <span className="datos-detail-value">{character.blood_type || 'N/A'}</span>
            </div>
            <div className="datos-detail-field">
              <span className="datos-detail-label">Altura</span>
              <span className="datos-detail-value">{character.height ? `${character.height} cm` : 'N/A'}</span>
            </div>
            <div className="datos-detail-field">
              <span className="datos-detail-label">Peso</span>
              <span className="datos-detail-value">{character.weight ? `${character.weight} kg` : 'N/A'}</span>
            </div>
            <div className="datos-detail-field">
              <span className="datos-detail-label">Nacionalidad</span>
              <span className="datos-detail-value">{character.nationality || 'N/A'}</span>
            </div>
            <div className="datos-detail-field">
              <span className="datos-detail-label">Ocupación</span>
              <span className="datos-detail-value">{character.occupation || 'N/A'}</span>
            </div>
          </div>

          <div className="datos-detail-description">
            <h3>Descripción</h3>
            <p>{character.description || 'Sin descripción disponible.'}</p>
          </div>

          {character.notable_quotes && character.notable_quotes.length > 0 && (
            <div className="datos-detail-quotes">
              <h3>Citas destacadas</h3>
              <ul>
                {character.notable_quotes.map((quote, idx) => (
                  <li key={idx}>"{quote}"</li>
                ))}
              </ul>
            </div>
          )}

          {isFavorite && (
            <div className="datos-detail-note">
              <h3>Nota Personal</h3>
              <textarea
                ref={noteRef}
                className="datos-detail-note-input"
                placeholder="Escribe una nota personal sobre este personaje..."
                defaultValue={note || ''}
                rows={4}
              />
              {noteMessage && (
                <div className={`datos-detail-note-msg ${noteMessage.type}`}>
                  {noteMessage.text}
                </div>
              )}
              <div className="datos-detail-note-actions">
                <button
                  className="datos-detail-note-save"
                  onClick={handleSaveNote}
                >
                  Guardar nota
                </button>
                {note && (
                  <button
                    className="datos-detail-note-delete"
                    onClick={handleDeleteNote}
                  >
                    Eliminar nota
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
