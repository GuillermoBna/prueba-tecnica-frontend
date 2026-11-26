import {
  ChangeDetectionStrategy,
  Component,
  signal,
  inject,
  OnInit,
  computed,
} from '@angular/core';

import { RickAndMorty } from './services/rick-and-morty';

import type { Resource, ResourceType, CharacterStatus } from './models/rick-and-morty.models';

import { Button, Card, Select, Table } from 'ui-lib';

import type { SelectOption, TableColumn, TableAction } from 'ui-lib';

@Component({
  selector: 'ui-root',
  standalone: true,
  imports: [Button, Card, Select, Table],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit {
  // Servicio de la API

  /** Servicio encargado de gestionar los recursos de la API. */
  protected readonly api = inject(RickAndMorty);

  // Estado de la interfaz

  /** Título principal de la aplicación. */
  protected readonly title = signal('Rick and Morty Explorer');

  /** Registro seleccionado para mostrar sus detalles. */
  protected readonly selectedRecord = signal<Resource | null>(null);

  /** Registro pendiente de confirmación para eliminar. */
  protected readonly recordToDelete = signal<Resource | null>(null);

  // Opciones de los filtros

  /** Recursos disponibles para consultar en la API. */
  protected readonly resourceOptions: SelectOption[] = [
    { label: 'Personajes', value: 'character' },
    { label: 'Episodios', value: 'episode' },
    { label: 'Ubicaciones', value: 'location' },
  ];

  /** Estados disponibles para filtrar personajes. */
protected readonly statusOptions: SelectOption[] = [
  { label: 'Todos los estados', value: 'all' },
  { label: 'Vivo', value: 'alive' },
  { label: 'Muerto', value: 'dead' },
  { label: 'Desconocido', value: 'unknown' },
];

  // Columnas dinámicas

  /** Define las columnas según el recurso seleccionado. */
  protected readonly dynamicColumns = computed<TableColumn[]>(() => {
    switch (this.api.resource()) {
      case 'episode':
        return [
          { key: 'id', header: 'ID' },
          { key: 'name', header: 'Nombre' },
          { key: 'air_date', header: 'Fecha de emisión' },
          { key: 'episode', header: 'Episodio' },
        ];

      case 'location':
        return [
          { key: 'id', header: 'ID' },
          { key: 'name', header: 'Nombre' },
          { key: 'type', header: 'Tipo' },
          { key: 'dimension', header: 'Dimensión' },
        ];

      default:
        return [
          { key: 'id', header: 'ID' },
          { key: 'name', header: 'Nombre' },
          { key: 'status', header: 'Estado' },
          { key: 'species', header: 'Especie' },
        ];
    }
  });

  // Ciclo de vida

  /** Carga los datos iniciales de la aplicación. */
  ngOnInit(): void {
    this.api.loadRecords();
  }

  // Gestión de filtros

  /**
   * Cambia el recurso seleccionado.
   * @param option Opción seleccionada por el usuario.
   */
  onResourceChanged(option: SelectOption): void {
    this.api.setResource(option.value as ResourceType);
  }

  /**
   * Cambia el filtro de estado de los personajes.
   * @param option Estado seleccionado por el usuario.
   */
  onStatusChanged(option: SelectOption): void {
  if (option.value === 'all') {
    this.api.setStatus(null);
    return;
  }

  this.api.setStatus(option.value as CharacterStatus);
}

  // Gestión de acciones

  /**
   * Procesa las acciones realizadas sobre una fila de la tabla.
   * @param event Acción y registro asociados al evento.
   */
  onRecordAction(event: TableAction<Resource>): void {
    if (event.action === 'view') {
      this.selectedRecord.set(event.row);
    }

    if (event.action === 'delete') {
      this.recordToDelete.set(event.row);
    }
  }

  /** Cierra el modal de detalles. */
  closeDetails(): void {
    this.selectedRecord.set(null);
  }

  /** Cancela la eliminación del registro. */
  cancelDelete(): void {
    this.recordToDelete.set(null);
  }

  /** Elimina temporalmente el registro de la lista local. */
  confirmDelete(): void {
    const record = this.recordToDelete();

    if (record === null) {
      return;
    }

    this.api.records.update((records) => records.filter((item) => item.id !== record.id));

    this.recordToDelete.set(null);
  }
}
