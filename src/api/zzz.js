const BASE_URL = '/api';
const TIMEOUT_MS = 60000;

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Error al obtener datos: ${response.status}`);
    }
    return response.json();
  } finally {
    clearTimeout(timeout);
  }
}

export function fetchCharacters(page = 1, limit = 12) {
  return fetchWithTimeout(`${BASE_URL}/characters?page=${page}&limit=${limit}`);
}

export function fetchCharacterById(id) {
  return fetchWithTimeout(`${BASE_URL}/characters/${id}`);
}
