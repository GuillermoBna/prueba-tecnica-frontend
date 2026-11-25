import {
  ChangeDetectionStrategy,
  Component,
  signal,
} from '@angular/core';

import { Button, Card } from 'ui-lib';

@Component({
  selector: 'ui-root',
  standalone: true,
  imports: [Button, Card],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('Rick and Morty Explorer');

  protected readonly clickCount = signal(0);

  protected readonly headerClickCount = signal(0);

  /** Incrementa el contador de clics del botón. */
  onButtonClicked(): void {
    this.clickCount.update(count => count + 1);
  }

  /** Incrementa el contador de clics del encabezado. */
  onCardHeaderClicked(): void {
    this.headerClickCount.update(count => count + 1);
  }
}