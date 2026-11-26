import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { RickAndMorty } from './rick-and-morty';

import type { ApiResponse, Character, Episode, Location } from '../models/rick-and-morty.models';

describe('RickAndMorty', () => {
  let service: RickAndMorty;
  let httpMock: HttpTestingController;

  const apiUrl = 'https://rickandmortyapi.com/api';

  // Datos simulados de un personaje.
  const mockCharacter: Character = {
    id: 1,
    name: 'Rick Sanchez',
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: {
      name: 'Earth (C-137)',
      url: `${apiUrl}/location/1`,
    },
    location: {
      name: 'Citadel of Ricks',
      url: `${apiUrl}/location/3`,
    },
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    episode: [`${apiUrl}/episode/1`],
    url: `${apiUrl}/character/1`,
    created: '2017-11-04T18:48:46.250Z',
  };

  // Datos simulados de un episodio.
  const mockEpisode: Episode = {
    id: 1,
    name: 'Pilot',
    air_date: 'December 2, 2013',
    episode: 'S01E01',
    characters: [`${apiUrl}/character/1`],
    url: `${apiUrl}/episode/1`,
    created: '2017-11-10T12:56:33.798Z',
  };

  // Datos simulados de una ubicación.
  const mockLocation: Location = {
    id: 1,
    name: 'Earth (C-137)',
    type: 'Planet',
    dimension: 'Dimension C-137',
    residents: [`${apiUrl}/character/1`],
    url: `${apiUrl}/location/1`,
    created: '2017-11-10T12:42:04.162Z',
  };

  /** Construye una respuesta paginada simulada. */
  function createResponse<T>(results: T[]): ApiResponse<T> {
    return {
      info: {
        count: results.length,
        pages: results.length > 0 ? 1 : 0,
        next: null,
        prev: null,
      },
      results,
    };
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(RickAndMorty);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  // 1. Verificar la creación del servicio.
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // 2. Verificar los valores iniciales.
  it('should initialize signals with default values', () => {
    expect(service.resource()).toBe('character');
    expect(service.status()).toBeNull();
    expect(service.records()).toEqual([]);
    expect(service.loading()).toBe(false);
    expect(service.error()).toBeNull();

    httpMock.expectNone(`${apiUrl}/character`);
  });

  // 3. Verificar la petición GET.
  it('should load characters using a GET request', () => {
    service.loadRecords();

    const request = httpMock.expectOne(`${apiUrl}/character`);

    expect(request.request.method).toBe('GET');

    request.flush(createResponse([mockCharacter]));

    expect(service.records()).toEqual([mockCharacter]);
    expect(service.error()).toBeNull();
  });

  // 4. Verificar el estado de carga.
  it('should update the loading state during a request', () => {
    service.loadRecords();

    expect(service.loading()).toBe(true);
    expect(service.records()).toEqual([]);

    const request = httpMock.expectOne(`${apiUrl}/character`);

    request.flush(createResponse([mockCharacter]));

    expect(service.loading()).toBe(false);
    expect(service.records()).toEqual([mockCharacter]);
  });

  // 5. Verificar el filtro Alive.
  it('should filter characters by alive status', () => {
    service.setStatus('alive');

    const request = httpMock.expectOne(`${apiUrl}/character?status=alive`);

    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('status')).toBe('alive');
    expect(service.status()).toBe('alive');

    request.flush(createResponse([mockCharacter]));

    expect(service.records()).toEqual([mockCharacter]);
  });

  // 6. Verificar el filtro Dead.
  it('should filter characters by dead status', () => {
    service.setStatus('dead');

    const request = httpMock.expectOne(`${apiUrl}/character?status=dead`);

    expect(request.request.params.get('status')).toBe('dead');
    expect(service.status()).toBe('dead');

    const deadCharacter: Character = {
      ...mockCharacter,
      status: 'Dead',
    };

    request.flush(createResponse([deadCharacter]));

    expect(service.records()).toEqual([deadCharacter]);
  });

  // 7. Verificar el filtro Unknown.
  it('should filter characters by unknown status', () => {
    service.setStatus('unknown');

    const request = httpMock.expectOne(`${apiUrl}/character?status=unknown`);

    expect(request.request.params.get('status')).toBe('unknown');
    expect(service.status()).toBe('unknown');

    const unknownCharacter: Character = {
      ...mockCharacter,
      status: 'unknown',
    };

    request.flush(createResponse([unknownCharacter]));

    expect(service.records()).toEqual([unknownCharacter]);
  });

  // 8. Verificar el restablecimiento del filtro.
  it('should reset the character status filter', () => {
    service.setStatus('alive');

    httpMock.expectOne(`${apiUrl}/character?status=alive`).flush(createResponse([mockCharacter]));

    service.setStatus(null);

    const request = httpMock.expectOne(`${apiUrl}/character`);

    expect(service.status()).toBeNull();
    expect(request.request.params.has('status')).toBe(false);

    request.flush(createResponse([mockCharacter]));

    expect(service.records()).toEqual([mockCharacter]);
  });

  // 9. Verificar el cambio a episodios.
  it('should load episodes and reset the status filter', () => {
    service.setStatus('alive');

    httpMock.expectOne(`${apiUrl}/character?status=alive`).flush(createResponse([mockCharacter]));

    service.setResource('episode');

    const request = httpMock.expectOne(`${apiUrl}/episode`);

    expect(service.resource()).toBe('episode');
    expect(service.status()).toBeNull();
    expect(request.request.params.has('status')).toBe(false);

    request.flush(createResponse([mockEpisode]));

    expect(service.records()).toEqual([mockEpisode]);
  });

  // 10. Verificar el cambio a ubicaciones.
  it('should load locations', () => {
    service.setResource('location');

    const request = httpMock.expectOne(`${apiUrl}/location`);

    expect(request.request.method).toBe('GET');
    expect(service.resource()).toBe('location');
    expect(service.status()).toBeNull();

    request.flush(createResponse([mockLocation]));

    expect(service.records()).toEqual([mockLocation]);
  });

  // 11. Verificar filtros incompatibles.
  it('should ignore status filters for non-character resources', () => {
    service.setResource('episode');

    httpMock.expectOne(`${apiUrl}/episode`).flush(createResponse([mockEpisode]));

    service.setStatus('alive');

    expect(service.status()).toBeNull();
    expect(service.records()).toEqual([mockEpisode]);

    service.setResource('location');

    httpMock.expectOne(`${apiUrl}/location`).flush(createResponse([mockLocation]));

    service.setStatus('dead');

    expect(service.status()).toBeNull();
    expect(service.records()).toEqual([mockLocation]);

    httpMock.expectNone(() => true);
  });

  // 12. Verificar el estado vacío ante un error 404.
  it('should handle a 404 response as an empty result', () => {
    service.loadRecords();

    const request = httpMock.expectOne(`${apiUrl}/character`);

    request.flush(
      { error: 'There is nothing here' },
      {
        status: 404,
        statusText: 'Not Found',
      },
    );

    expect(service.records()).toEqual([]);
    expect(service.error()).toBeNull();
    expect(service.loading()).toBe(false);
  });

  // 13. Verificar errores del servidor.
  it('should handle server errors', () => {
    service.loadRecords();

    const request = httpMock.expectOne(`${apiUrl}/character`);

    request.flush(
      { error: 'Internal Server Error' },
      {
        status: 500,
        statusText: 'Internal Server Error',
      },
    );

    expect(service.records()).toEqual([]);
    expect(service.loading()).toBe(false);

    expect(service.error()).toBe('No se pudieron cargar los datos. Inténtalo nuevamente.');
  });

  // 14. Verificar la recuperación después de un error.
  it('should clear previous errors when loading again', () => {
    service.loadRecords();

    httpMock.expectOne(`${apiUrl}/character`).flush(
      { error: 'Internal Server Error' },
      {
        status: 500,
        statusText: 'Internal Server Error',
      },
    );

    expect(service.error()).not.toBeNull();

    service.loadRecords();

    expect(service.error()).toBeNull();
    expect(service.loading()).toBe(true);

    httpMock.expectOne(`${apiUrl}/character`).flush(createResponse([mockCharacter]));

    expect(service.records()).toEqual([mockCharacter]);
    expect(service.loading()).toBe(false);
    expect(service.error()).toBeNull();
  });

  // 15. Verificar la cancelación de peticiones anteriores.
  it('should cancel the previous request when changing resources', () => {
    service.loadRecords();

    const previousRequest = httpMock.expectOne(`${apiUrl}/character`);

    expect(previousRequest.cancelled).toBe(false);

    service.setResource('episode');

    expect(previousRequest.cancelled).toBe(true);
    expect(service.loading()).toBe(true);

    const currentRequest = httpMock.expectOne(`${apiUrl}/episode`);

    currentRequest.flush(createResponse([mockEpisode]));

    expect(service.records()).toEqual([mockEpisode]);
    expect(service.resource()).toBe('episode');
    expect(service.loading()).toBe(false);
  });
});
