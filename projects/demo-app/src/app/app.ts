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

interface DemoCharacter {
  id: number;
  name: string;
  status: string;
  species: string;
}

@Component({
  selector: 'ui-root',
  standalone: true,
  imports: [Button, Card, Select, Table],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit {
  protected readonly api = inject(RickAndMorty);

  /** Registro seleccionado para mostrar sus detalles. */
  protected readonly selectedRecord = signal<Resource | null>(null);

  /** Registro pendiente de confirmación para eliminar. */
  protected readonly recordToDelete = signal<Resource | null>(null);

  /** Carga los datos iniciales de la aplicación. */
  ngOnInit(): void {
    this.api.loadRecords();
  }
  protected readonly title = signal('Rick and Morty Explorer');

  protected readonly clickCount = signal(0);

  protected readonly headerClickCount = signal(0);

  protected readonly selectedResource = signal<string | null>(null);

  protected readonly selectedStatus = signal<string | null>(null);

  protected readonly lastSelection = signal('Ninguna');

  protected readonly resourceOptions: SelectOption[] = [
    { label: 'Characters', value: 'character' },
    { label: 'Episodes', value: 'episode' },
    { label: 'Locations', value: 'location' },
  ];

  protected readonly statusOptions: SelectOption[] = [
    { label: 'Alive', value: 'alive' },
    { label: 'Dead', value: 'dead' },
    { label: 'Unknown', value: 'unknown' },
  ];

  /** Incrementa el contador de clics del botón. */
  onButtonClicked(): void {
    this.clickCount.update((count) => count + 1);
  }

  /** Incrementa el contador de clics del encabezado. */
  onCardHeaderClicked(): void {
    this.headerClickCount.update((count) => count + 1);
  }

  /** Registra la última opción seleccionada. */
  onSelectChanged(option: SelectOption): void {
    this.lastSelection.set(option.label);
  }
  protected readonly tableColumns: TableColumn[] = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Nombre' },
    { key: 'status', header: 'Estado' },
    { key: 'species', header: 'Especie' },
  ];

  /** Cambia el recurso seleccionado. */
  onResourceChanged(option: SelectOption): void {
    this.api.setResource(option.value as ResourceType);
  }

  /** Cambia el filtro de estado. */
  onStatusChanged(option: SelectOption): void {
    this.api.setStatus(option.value as CharacterStatus);
  }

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

  protected readonly tableRows = signal<DemoCharacter[]>([
    {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
    },
    {
      id: 2,
      name: 'Morty Smith',
      status: 'Alive',
      species: 'Human',
    },
    {
      id: 3,
      name: 'Summer Smith',
      status: 'Alive',
      species: 'Human',
    },
  ]);

  protected readonly lastTableAction = signal('Ninguna');

  /** Registra la acción realizada sobre una fila. */
  onTableAction(event: TableAction<DemoCharacter>): void {
    this.lastTableAction.set(`${event.action}: ${event.row.name}`);
  }
  /** Procesa las acciones de la tabla. */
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

  /** Elimina el registro de la lista local. */
  confirmDelete(): void {
    const record = this.recordToDelete();

    if (record === null) {
      return;
    }

    this.api.records.update((records) => records.filter((item) => item.id !== record.id));

    this.recordToDelete.set(null);
  }
}
