import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { Button } from './button';

describe('Button', () => {
  let component: Button;
  let fixture: ComponentFixture<Button>;
  let button: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Button],
    }).compileComponents();

    fixture = TestBed.createComponent(Button);
    component = fixture.componentInstance;

    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    button = element.querySelector('button')!;
  });

  // 1. Verificar la creación del componente.
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // 2. Verificar la etiqueta del botón.
  it('should render the provided label', async () => {
    fixture.componentRef.setInput('label', 'Guardar');
    await fixture.whenStable();

    expect(button.textContent).toContain('Guardar');
  });

  // 3. Verificar la emisión del evento clicked.
  it('should emit clicked when enabled', () => {
    const listener = vi.fn();
    component.clicked.subscribe(listener);

    button.click();

    expect(listener).toHaveBeenCalledTimes(1);
  });

  // 4. Verificar el estado deshabilitado.
  it('should not emit clicked when disabled', async () => {
    const listener = vi.fn();
    component.clicked.subscribe(listener);

    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();

    button.click();
    component.onClick();

    expect(button.disabled).toBe(true);
    expect(listener).not.toHaveBeenCalled();
  });

  // 5. Verificar el bloqueo durante la carga.
  it('should not emit clicked when loading', async () => {
    const listener = vi.fn();
    component.clicked.subscribe(listener);

    fixture.componentRef.setInput('loading', true);
    await fixture.whenStable();

    button.click();
    component.onClick();

    expect(button.disabled).toBe(true);
    expect(listener).not.toHaveBeenCalled();
  });

  // 6. Verificar la aparición del spinner.
  it('should display a spinner when loading', async () => {
    fixture.componentRef.setInput('loading', true);
    await fixture.whenStable();

    expect(button.querySelector('.animate-spin')).not.toBeNull();
    expect(button.getAttribute('aria-busy')).toBe('true');

    fixture.componentRef.setInput('loading', false);
    await fixture.whenStable();

    expect(button.querySelector('.animate-spin')).toBeNull();
    expect(button.getAttribute('aria-busy')).toBe('false');
  });

  // 7. Verificar las variantes visuales.
  it('should apply the correct variant classes', async () => {
    expect(button.classList.contains('bg-green-600')).toBe(true);

    fixture.componentRef.setInput('variant', 'secondary');
    await fixture.whenStable();

    expect(button.classList.contains('bg-slate-600')).toBe(true);

    fixture.componentRef.setInput('variant', 'danger');
    await fixture.whenStable();

    expect(button.classList.contains('bg-red-600')).toBe(true);
  });

  // 8. Verificar los tamaños disponibles.
  it('should apply the correct size classes', async () => {
    expect(button.classList.contains('text-base')).toBe(true);

    fixture.componentRef.setInput('size', 'sm');
    await fixture.whenStable();

    expect(button.classList.contains('text-sm')).toBe(true);

    fixture.componentRef.setInput('size', 'lg');
    await fixture.whenStable();

    expect(button.classList.contains('text-lg')).toBe(true);
  });
});
