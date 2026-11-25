import {
  ChangeDetectionStrategy,
  Component,
  signal,
} from '@angular/core';

import { Button, Card, Select } from 'ui-lib';
import type { SelectOption } from 'ui-lib';

@Component({
  selector: 'ui-root',
  standalone: true,
  imports: [Button, Card, Select],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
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
    this.clickCount.update(count => count + 1);
  }

  /** Incrementa el contador de clics del encabezado. */
  onCardHeaderClicked(): void {
    this.headerClickCount.update(count => count + 1);
  }

  /** Registra la última opción seleccionada. */
  onSelectChanged(option: SelectOption): void {
    this.lastSelection.set(option.label);
  }
}