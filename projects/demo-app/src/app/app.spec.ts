import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { App } from './app';
import { RickAndMorty } from './services/rick-and-morty';

import type { ApiResponse, Character, Episode, Location } from './models/rick-and-morty.models';

describe('App', () => {
  let fixture: ComponentFixture<App>;
  let component: App;
  let element: HTMLElement;
  let service: RickAndMorty;
  let httpMock: HttpTestingController;

  const apiUrl = 'https://rickandmortyapi.com/api';

  // Personajes simulados.
  const mockRick: Character = {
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
    image: `${apiUrl}/character/avatar/1.jpeg`,
    episode: [`${apiUrl}/episode/1`],
    url: `${apiUrl}/character/1`,
    created: '2017-11-04T18:48:46.250Z',
  };

  const mockMorty: Character = {
    ...mockRick,
    id: 2,
    name: 'Morty Smith',
    image: `${apiUrl}/character/avatar/2.jpeg`,
    url: `${apiUrl}/character/2`,
  };

  // Episodio simulado.
  const mockEpisode: Episode = {
    id: 1,
    name: 'Pilot',
    air_date: 'December 2, 2013',
    episode: 'S01E01',
    characters: [`${apiUrl}/character/1`, `${apiUrl}/character/2`],
    url: `${apiUrl}/episode/1`,
    created: '2017-11-10T12:56:33.798Z',
  };

  // Ubicación simulada.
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

  /** Inicializa la aplicación con personajes simulados. */
  async function initializeApp(): Promise<void> {
    fixture.detectChanges();

    httpMock.expectOne(`${apiUrl}/character`).flush(createResponse([mockRick, mockMorty]));

    await fixture.whenStable();
  }

  /** Simula un clic sobre un botón según su texto. */
  function clickButton(container: HTMLElement, label: string): void {
    const buttons = Array.from(container.querySelectorAll<HTMLButtonElement>('button'));

    const button = buttons.find((item) => item.textContent?.trim() === label);

    if (!button) {
      throw new Error(`No se encontró el botón: ${label}`);
    }

    button.click();
  }

  /** Simula un cambio en un selector HTML. */
  function changeSelect(index: number, value: string): void {
    const selects = element.querySelectorAll<HTMLSelectElement>('ui-select select');

    const select = selects[index];

    if (!select) {
      throw new Error(`No se encontró el selector: ${index}`);
    }

    select.value = value;
    select.dispatchEvent(new Event('change'));
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    service = TestBed.inject(RickAndMorty);
    httpMock = TestBed.inject(HttpTestingController);

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => {
    httpMock.verify();
  });

  // 1. Verificar la creación de la aplicación.
  it('should create the app', async () => {
    await initializeApp();

    expect(component).toBeTruthy();
  });

  // 2. Verificar el título principal.
  it('should render the application title', async () => {
    await initializeApp();

    expect(element.querySelector('h1')?.textContent).toContain('Rick and Morty Explorer');
  });

  // 3. Verificar la petición inicial.
  it('should load characters on initialization', async () => {
    fixture.detectChanges();

    const request = httpMock.expectOne(`${apiUrl}/character`);

    expect(request.request.method).toBe('GET');
    expect(service.loading()).toBe(true);

    request.flush(createResponse([mockRick, mockMorty]));

    await fixture.whenStable();

    expect(service.resource()).toBe('character');
    expect(service.records()).toEqual([mockRick, mockMorty]);
    expect(service.loading()).toBe(false);
  });

  // 4. Verificar los registros de la tabla.
  it('should render characters in the table', async () => {
    await initializeApp();

    const table = element.querySelector('ui-table');

    expect(table?.textContent).toContain('Rick Sanchez');
    expect(table?.textContent).toContain('Morty Smith');
    expect(table?.textContent).toContain('Estado');
    expect(table?.textContent).toContain('Especie');

    expect(element.querySelectorAll('ui-table tbody tr').length).toBe(2);
  });

  // 5. Verificar el cambio a episodios.
  it('should display episode records and columns', async () => {
    await initializeApp();

    changeSelect(0, 'episode');

    httpMock.expectOne(`${apiUrl}/episode`).flush(createResponse([mockEpisode]));

    await fixture.whenStable();

    expect(service.resource()).toBe('episode');
    expect(service.status()).toBeNull();

    expect(element.querySelector('ui-table thead')?.textContent).toContain('Fecha de emisión');

    expect(element.querySelector('ui-table tbody')?.textContent).toContain('Pilot');

    const statusSelect = element.querySelectorAll<HTMLSelectElement>('ui-select select')[1];

    expect(statusSelect.disabled).toBe(true);
  });

  // 6. Verificar el cambio a ubicaciones.
  it('should display location records and columns', async () => {
    await initializeApp();

    changeSelect(0, 'location');

    httpMock.expectOne(`${apiUrl}/location`).flush(createResponse([mockLocation]));

    await fixture.whenStable();

    expect(service.resource()).toBe('location');

    expect(element.querySelector('ui-table thead')?.textContent).toContain('Dimensión');

    expect(element.querySelector('ui-table tbody')?.textContent).toContain('Earth (C-137)');
  });

  // 7. Verificar el filtro de personajes.
  it('should filter characters by the selected status', async () => {
    await initializeApp();

    changeSelect(1, 'alive');

    const request = httpMock.expectOne(`${apiUrl}/character?status=alive`);

    expect(request.request.method).toBe('GET');

    request.flush(createResponse([mockRick]));

    await fixture.whenStable();

    expect(service.status()).toBe('alive');
    expect(service.records()).toEqual([mockRick]);

    expect(element.querySelectorAll('ui-table tbody tr').length).toBe(1);
  });

  // 8. Verificar el restablecimiento del filtro.
  it('should reset the character status filter', async () => {
    await initializeApp();

    changeSelect(1, 'alive');

    httpMock.expectOne(`${apiUrl}/character?status=alive`).flush(createResponse([mockRick]));

    await fixture.whenStable();

    changeSelect(1, 'all');

    httpMock.expectOne(`${apiUrl}/character`).flush(createResponse([mockRick, mockMorty]));

    await fixture.whenStable();

    expect(service.status()).toBeNull();
    expect(service.records().length).toBe(2);
  });

  // 9. Verificar la apertura del modal de detalles.
  it('should open the selected record details', async () => {
    await initializeApp();

    const row = element.querySelector<HTMLElement>('ui-table tbody tr:first-child')!;

    clickButton(row, 'Ver');

    await fixture.whenStable();

    const dialog = element.querySelector('[role="dialog"]');

    expect(dialog).not.toBeNull();
    expect(dialog?.textContent).toContain('Rick Sanchez');
    expect(dialog?.textContent).toContain('Human');
  });

  // 10. Verificar el cierre del modal.
  it('should close the record details', async () => {
    await initializeApp();

    component.onRecordAction({
      action: 'view',
      row: mockRick,
    });

    await fixture.whenStable();

    expect(element.querySelector('[role="dialog"]')).not.toBeNull();

    component.closeDetails();

    await fixture.whenStable();

    expect(element.querySelector('[role="dialog"]')).toBeNull();
  });

  // 11. Verificar el modal de eliminación.
  it('should open the delete confirmation dialog', async () => {
    await initializeApp();

    const row = element.querySelector<HTMLElement>('ui-table tbody tr:first-child')!;

    clickButton(row, 'Eliminar');

    await fixture.whenStable();

    const dialog = element.querySelector('[role="alertdialog"]');

    expect(dialog).not.toBeNull();
    expect(dialog?.textContent).toContain('Rick Sanchez');
    expect(service.records().length).toBe(2);
  });

  // 12. Verificar la cancelación de la eliminación.
  it('should preserve records when deletion is cancelled', async () => {
    await initializeApp();

    component.onRecordAction({
      action: 'delete',
      row: mockRick,
    });

    await fixture.whenStable();

    const dialog = element.querySelector<HTMLElement>('[role="alertdialog"]')!;

    clickButton(dialog, 'Cancelar');

    await fixture.whenStable();

    expect(service.records()).toEqual([mockRick, mockMorty]);

    expect(element.querySelector('[role="alertdialog"]')).toBeNull();
  });

  // 13. Verificar la eliminación local.
  it('should remove the selected record locally', async () => {
    await initializeApp();

    component.onRecordAction({
      action: 'delete',
      row: mockRick,
    });

    await fixture.whenStable();

    const dialog = element.querySelector<HTMLElement>('[role="alertdialog"]')!;

    clickButton(dialog, 'Eliminar');

    await fixture.whenStable();

    expect(service.records()).toEqual([mockMorty]);

    expect(element.querySelector('ui-table tbody')?.textContent).not.toContain('Rick Sanchez');

    expect(element.querySelector('ui-table tbody')?.textContent).toContain('Morty Smith');

    expect(element.querySelector('[role="alertdialog"]')).toBeNull();

    httpMock.expectNone(() => true);
  });

  // 14. Verificar eliminación sin registro seleccionado.
  it('should preserve records when no deletion is pending', async () => {
    await initializeApp();

    component.confirmDelete();

    await fixture.whenStable();

    expect(service.records()).toEqual([mockRick, mockMorty]);
  });
});
