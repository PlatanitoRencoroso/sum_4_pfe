import { useState, useEffect } from 'react';
import { fetchCharacters, fetchCharacterById } from '../api/zzz';

/**
 * Hook personalizado para obtener la lista de personajes.
 * Maneja estados de carga, error y datos.
 * @param {number} page - Página a cargar
 * @param {number} limit - Cantidad por página
 */
export function useCharacters(page = 1, limit = 12) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    let cancelled = false;

    async function loadCharacters() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchCharacters(page, limit);
        if (!cancelled) {
          setCharacters(data.documents || []);
          setTotalPages(data.total_pages || 1);
        }
      } catch (err) {
        if (!cancelled) {
            if (err.name === 'AbortError') {
            setError('La API tardó demasiado en responder. Render puede estar despertando (hasta 60s). Intenta de nuevo.');
          } else if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
            setError('No se pudo conectar con la API. Verifica tu conexión a internet.');
          } else {
            setError(err.message || 'Error desconocido al cargar personajes');
          }
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCharacters();
    return () => { cancelled = true; };
  }, [page, limit]);

  return { characters, loading, error, totalPages };
}

/**
 * Hook personalizado para obtener un personaje por su ID.
 * Maneja estados de carga, error y datos.
 * @param {string|number|null} id - ID del personaje a obtener
 */
export function useCharacter(id) {
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function loadCharacter() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchCharacterById(id);
        if (!cancelled) {
          setCharacter(data);
        }
      } catch (err) {
        if (!cancelled) {
          if (err.name === 'AbortError') {
            setError('La API tardó demasiado en responder. Intenta de nuevo.');
          } else if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
            setError('No se pudo conectar con la API. Verifica tu conexión a internet.');
          } else {
            setError(err.message || 'Error desconocido al cargar el personaje');
          }
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCharacter();
    return () => { cancelled = true; };
  }, [id]);

  return { character, loading, error };
}
