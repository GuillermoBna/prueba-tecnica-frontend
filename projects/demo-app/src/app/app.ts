import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Button } from 'ui-lib';

@Component({
  selector: 'ui-root',
  standalone: true,
  imports: [Button],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('Rick and Morty Explorer');

  protected readonly clickCount = signal(0);

  /** Incrementa el contador de clics. */
  onButtonClicked(): void {
    this.clickCount.update(count => count + 1);
  }
}