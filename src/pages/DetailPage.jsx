import { useCharacter } from '../hooks/useDatos';
import DatosDetail from '../components/DatosDetail';
import Spinner from '../components/Spinner';
import './DetailPage.css';

/**
 * Página de detalle de un personaje específico.
 * Muestra la información completa y permite gestionar favoritos y notas.
 * @param {string} characterId - ID del personaje a mostrar
 * @param {Function} onNavigate - Función para navegar a otras vistas
 * @param {Array} favorites - Lista de personajes favoritos
 * @param {Object} notes - Mapa de notas personales
 * @param {Function} onToggleFavorite - Callback para gestionar favoritos
 * @param {Function} onSaveNote - Callback para guardar nota
 * @param {Function} onDeleteNote - Callback para eliminar nota
 */
export default function DetailPage({
  characterId,
  onNavigate,
  favorites,
  notes,
  onToggleFavorite,
  onSaveNote,
  onDeleteNote
}) {
  const { character, loading, error } = useCharacter(characterId);

  // Verifica si el personaje actual es favorito
  const isFavorite = favorites.some(f => f._id === characterId);

  // Maneja la vuelta a la página anterior
  const handleBack = () => {
    onNavigate('home');
  };

  if (loading) return <Spinner />;

  if (error) {
    return (
      <div className="detail-error">
        <div className="detail-error-icon">⚠</div>
        <h2>Error al cargar el personaje</h2>
        <p>{error}</p>
        <button className="detail-error-back" onClick={handleBack}>
          ← Volver al inicio
        </button>
      </div>
    );
  }

  if (!character) {
    return (
      <div className="detail-error">
        <div className="detail-error-icon">?</div>
        <h2>Personaje no encontrado</h2>
        <button className="detail-error-back" onClick={handleBack}>
          ← Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <DatosDetail
        character={character}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
        note={notes[characterId] || ''}
        onSaveNote={onSaveNote}
        onDeleteNote={onDeleteNote}
        onBack={handleBack}
      />
    </div>
  );
}
