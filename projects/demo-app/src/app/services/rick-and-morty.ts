import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Subscription } from 'rxjs';

import type {
  ApiResponse,
  Resource,
  ResourceType,
  CharacterStatus,
} from '../models/rick-and-morty.models';

@Injectable({
  providedIn: 'root',
})
export class RickAndMorty {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'https://rickandmortyapi.com/api';

  private activeRequest?: Subscription;

  /** Recurso seleccionado actualmente. */
  readonly resource = signal<ResourceType>('character');

  /** Filtro de estado seleccionado. */
  readonly status = signal<CharacterStatus | null>(null);

  /** Registros obtenidos desde la API. */
  readonly records = signal<Resource[]>([]);

  /** Indica si existe una petición en curso. */
  readonly loading = signal(false);

  /** Mensaje de error de la última petición. */
  readonly error = signal<string | null>(null);

  /**
   * Cambia el recurso y restablece el filtro.
   * @param resource Recurso que se desea consultar.
   */
  setResource(resource: ResourceType): void {
    this.resource.set(resource);
    this.status.set(null);
    this.loadRecords();
  }

  /**
   * Actualiza el filtro de estado de los personajes.
   * @param status Estado seleccionado o null para consultar todos.
   */
  setStatus(status: CharacterStatus | null): void {
    if (this.resource() !== 'character') {
      return;
    }

    this.status.set(status);
    this.loadRecords();
  }

  /** Obtiene los registros del recurso seleccionado. */
  loadRecords(): void {
    this.activeRequest?.unsubscribe();

    this.loading.set(true);
    this.error.set(null);
    this.records.set([]);

    let params = new HttpParams();

    const status = this.status();

    if (this.resource() === 'character' && status !== null) {
      params = params.set('status', status);
    }

    this.activeRequest = this.http
      .get<ApiResponse<Resource>>(`${this.apiUrl}/${this.resource()}`, { params })
      .subscribe({
        next: (response) => {
          this.records.set(response.results);
          this.loading.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.records.set([]);

          if (error.status !== 404) {
            this.error.set('No se pudieron cargar los datos. Inténtalo nuevamente.');
          }

          this.loading.set(false);
        },
      });
  }
}
