import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { Select } from './select';
import type { SelectOption } from './select';

describe('Select', () => {
  let component: Select;
  let fixture: ComponentFixture<Select>;
  let element: HTMLElement;
  let selectElement: HTMLSelectElement;

  const testOptions: SelectOption[] = [
    { label: 'Personajes', value: 'character' },
    { label: 'Episodios', value: 'episode' },
    { label: 'Ubicaciones', value: 'location' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Select],
    }).compileComponents();

    fixture = TestBed.createComponent(Select);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('options', testOptions);

    await fixture.whenStable();

    element = fixture.nativeElement as HTMLElement;
    selectElement = element.querySelector('select')!;
  });

  // 1. Verificar la creación del componente.
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // 2. Verificar la etiqueta.
  it('should render the provided label', async () => {
    fixture.componentRef.setInput('label', 'Seleccionar recurso');
    await fixture.whenStable();

    expect(element.querySelector('label span')?.textContent)
      .toContain('Seleccionar recurso');
  });

  // 3. Verificar el placeholder.
  it('should render the provided placeholder', async () => {
    fixture.componentRef.setInput('placeholder', 'Elige un recurso');
    await fixture.whenStable();

    expect(selectElement.options[0].textContent)
      .toContain('Elige un recurso');

    expect(selectElement.options[0].disabled).toBe(true);
    expect(selectElement.options[0].value).toBe('');
  });

  // 4. Verificar las opciones disponibles.
  it('should render all provided options', () => {
    expect(selectElement.options.length).toBe(4);

    expect(selectElement.options[1].value).toBe('character');
    expect(selectElement.options[2].value).toBe('episode');
    expect(selectElement.options[3].value).toBe('location');

    expect(selectElement.options[1].textContent)
      .toContain('Personajes');

    expect(selectElement.options[2].textContent)
      .toContain('Episodios');

    expect(selectElement.options[3].textContent)
      .toContain('Ubicaciones');
  });

  // 5. Verificar el valor recibido externamente.
  it('should update the selected value from an input', async () => {
    fixture.componentRef.setInput('value', 'episode');
    await fixture.whenStable();

    expect(component.value()).toBe('episode');
    expect(selectElement.value).toBe('episode');
  });

  // 6. Verificar la selección y emisión de eventos.
  it('should update the model and emit selection events', async () => {
    const listener = vi.fn();
    const valueListener = vi.fn();

    component.selectionChange.subscribe(listener);
    component.value.subscribe(valueListener);

    selectElement.value = 'location';
    selectElement.dispatchEvent(new Event('change'));

    await fixture.whenStable();

    expect(component.value()).toBe('location');
    expect(selectElement.value).toBe('location');

    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalledWith(testOptions[2]);

    expect(valueListener).toHaveBeenCalledTimes(1);
    expect(valueListener).toHaveBeenCalledWith('location');
  });

  // 7. Verificar el estado deshabilitado.
  it('should prevent selection when disabled', async () => {
    const listener = vi.fn();
    component.selectionChange.subscribe(listener);

    fixture.componentRef.setInput('value', 'character');
    fixture.componentRef.setInput('disabled', true);

    await fixture.whenStable();

    component.onSelectionChange('episode');

    expect(selectElement.disabled).toBe(true);
    expect(component.value()).toBe('character');
    expect(listener).not.toHaveBeenCalled();
  });

  // 8. Verificar el bloqueo durante la carga.
  it('should prevent selection when loading', async () => {
    const listener = vi.fn();
    component.selectionChange.subscribe(listener);

    fixture.componentRef.setInput('value', 'character');
    fixture.componentRef.setInput('loading', true);

    await fixture.whenStable();

    component.onSelectionChange('location');

    expect(selectElement.disabled).toBe(true);
    expect(component.value()).toBe('character');
    expect(listener).not.toHaveBeenCalled();
  });

  // 9. Verificar el spinner y el estado de carga.
  it('should display a spinner when loading', async () => {
    fixture.componentRef.setInput('loading', true);
    await fixture.whenStable();

    expect(element.querySelector('.animate-spin')).not.toBeNull();
    expect(selectElement.getAttribute('aria-busy')).toBe('true');

    expect(selectElement.options[0].textContent)
      .toContain('Cargando...');

    fixture.componentRef.setInput('loading', false);
    await fixture.whenStable();

    expect(element.querySelector('.animate-spin')).toBeNull();
    expect(selectElement.getAttribute('aria-busy')).toBe('false');
    expect(selectElement.disabled).toBe(false);
  });

  // 10. Verificar el manejo de opciones inexistentes.
  it('should ignore unknown option values', async () => {
    const listener = vi.fn();
    component.selectionChange.subscribe(listener);

    fixture.componentRef.setInput('value', 'character');
    await fixture.whenStable();

    component.onSelectionChange('invalid-option');

    expect(component.value()).toBe('character');
    expect(listener).not.toHaveBeenCalled();
  });

  // 11. Verificar identificadores únicos y accesibilidad.
  it('should generate unique and accessible identifiers', async () => {
    const secondFixture = TestBed.createComponent(Select);
    await secondFixture.whenStable();

    const secondElement = secondFixture.nativeElement as HTMLElement;
    const secondSelect = secondElement.querySelector('select')!;

    expect(selectElement.id).not.toBe('');
    expect(secondSelect.id).not.toBe('');
    expect(selectElement.id).not.toBe(secondSelect.id);

    expect(element.querySelector('label')?.htmlFor)
      .toBe(selectElement.id);

    expect(selectElement.name).toBe(selectElement.id);

    expect(secondElement.querySelector('label')?.htmlFor)
      .toBe(secondSelect.id);

    expect(secondSelect.name).toBe(secondSelect.id);
  });
});