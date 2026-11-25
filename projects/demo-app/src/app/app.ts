import { Component, signal } from '@angular/core';

@Component({
  selector: 'ui-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('demo-app');
}
