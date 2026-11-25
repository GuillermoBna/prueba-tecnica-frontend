/** Representa un personaje de la API. */
export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: {
    name: string;
    url: string;
  };
  location: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
  url: string;
  created: string;
}

/** Representa un episodio de la API. */
export interface Episode {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  characters: string[];
  url: string;
  created: string;
}

/** Representa una ubicación de la API. */
export interface Location {
  id: number;
  name: string;
  type: string;
  dimension: string;
  residents: string[];
  url: string;
  created: string;
}

/** Recursos disponibles en la API. */
export type ResourceType = 'character' | 'episode' | 'location';

/** Estados disponibles para filtrar personajes. */
export type CharacterStatus = 'alive' | 'dead' | 'unknown';

/** Unión de los recursos disponibles. */
export type Resource = Character | Episode | Location;

/** Estructura genérica de una respuesta paginada. */
export interface ApiResponse<T> {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: T[];
}
