import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { Card } from './card';

/** Componente auxiliar para probar la proyección de contenido. */
@Component({
  standalone: true,
  imports: [Card],
  template: `
    <ui-card title="Tarjeta de prueba">
      <p class="test-content">Contenido personalizado</p>
    </ui-card>
  `,
})
class TestHostComponent {}

describe('Card', () => {
  let component: Card;
  let fixture: ComponentFixture<Card>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Card, TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Card);
    component = fixture.componentInstance;

    await fixture.whenStable();

    element = fixture.nativeElement as HTMLElement;
  });

  // 1. Verificar la creación del componente.
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // 2. Verificar el título.
  it('should render the provided title', async () => {
    fixture.componentRef.setInput('title', 'Personajes');
    await fixture.whenStable();

    expect(element.querySelector('h2')?.textContent)
      .toContain('Personajes');
  });

  // 3. Verificar el subtítulo.
  it('should render the provided subtitle', async () => {
    fixture.componentRef.setInput('subtitle', 'Lista de personajes');
    await fixture.whenStable();

    expect(element.querySelector('header .text-sm')?.textContent)
      .toContain('Lista de personajes');
  });

  // 4. Verificar que el subtítulo sea opcional.
  it('should not render the subtitle when null', async () => {
    fixture.componentRef.setInput('subtitle', 'Subtítulo de prueba');
    await fixture.whenStable();

    expect(element.querySelector('header .text-sm')).not.toBeNull();

    fixture.componentRef.setInput('subtitle', null);
    await fixture.whenStable();

    expect(element.querySelector('header .text-sm')).toBeNull();
  });

  // 5. Verificar el evento del encabezado.
  it('should emit headerClicked when the header is clicked', () => {
    const listener = vi.fn();
    component.headerClicked.subscribe(listener);

    const headerButton = element.querySelector<HTMLButtonElement>('header button')!;

    headerButton.click();

    expect(listener).toHaveBeenCalledTimes(1);
  });

  // 6. Verificar los estilos de elevación.
  it('should apply the correct elevation classes', async () => {
    const article = element.querySelector('article')!;

    expect(article.classList.contains('shadow-none')).toBe(true);

    fixture.componentRef.setInput('elevation', 'raised');
    await fixture.whenStable();

    expect(article.classList.contains('shadow-xl')).toBe(true);
    expect(article.classList.contains('shadow-none')).toBe(false);

    fixture.componentRef.setInput('elevation', 'outlined');
    await fixture.whenStable();

    expect(article.classList.contains('border-slate-600')).toBe(true);
    expect(article.classList.contains('shadow-xl')).toBe(false);
  });

  // 7. Verificar la proyección de contenido.
  it('should render projected content', async () => {
    const hostFixture = TestBed.createComponent(TestHostComponent);

    await hostFixture.whenStable();

    const hostElement = hostFixture.nativeElement as HTMLElement;
    const content = hostElement.querySelector('ui-card .test-content');

    expect(content).not.toBeNull();
    expect(content?.textContent).toContain('Contenido personalizado');
  });
});