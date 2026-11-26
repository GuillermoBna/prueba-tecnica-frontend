import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { Table } from './table';
import type { TableColumn } from './table';

/** Representa un registro utilizado en las pruebas. */
interface TestRow {
  id: number;
  name: string;
  active: boolean;
  description: string | null;
}

/** Modelo alternativo para comprobar la reutilización. */
interface TestProduct {
  code: string;
  product: string;
  price: number;
}

describe('Table', () => {
  let component: Table<TestRow>;
  let fixture: ComponentFixture<Table<TestRow>>;
  let element: HTMLElement;

  const testRows: TestRow[] = [
    {
      id: 1,
      name: 'Registro A',
      active: true,
      description: null,
    },
    {
      id: 2,
      name: 'Registro B',
      active: false,
      description: 'Descripción de prueba',
    },
  ];

  const testColumns: TableColumn[] = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Nombre' },
    { key: 'active', header: 'Activo' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Table],
    }).compileComponents();

    fixture = TestBed.createComponent(Table<TestRow>);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('rows', testRows);
    fixture.componentRef.setInput('columns', testColumns);

    await fixture.whenStable();

    element = fixture.nativeElement as HTMLElement;
  });

  // 1. Verificar la creación del componente.
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // 2. Verificar los encabezados.
  it('should render the provided column headers', () => {
    const headers = Array.from(
      element.querySelectorAll('thead th')
    ).map((header) => header.textContent?.trim());

    expect(headers).toEqual([
      'ID',
      'Nombre',
      'Activo',
      'Acciones',
    ]);
  });

  // 3. Verificar los registros de la tabla.
  it('should render the provided rows', () => {
    const rows = element.querySelectorAll('tbody tr');

    expect(rows.length).toBe(2);

    expect(rows[0].textContent).toContain('Registro A');
    expect(rows[1].textContent).toContain('Registro B');
  });

  // 4. Verificar la conversión de valores.
  it('should convert cell values into strings', () => {
    expect(component.getCellValue(testRows[0], 'id'))
      .toBe('1');

    expect(component.getCellValue(testRows[0], 'name'))
      .toBe('Registro A');

    expect(component.getCellValue(testRows[0], 'active'))
      .toBe('true');

    expect(component.getCellValue(testRows[1], 'active'))
      .toBe('false');
  });

  // 5. Verificar valores nulos o inexistentes.
  it('should return a dash for missing or null values', () => {
    expect(component.getCellValue(testRows[0], 'description'))
      .toBe('—');

    expect(component.getCellValue(testRows[0], 'unknown'))
      .toBe('—');
  });

  // 6. Verificar el estado vacío.
  it('should display the empty message when there are no rows', async () => {
    fixture.componentRef.setInput('rows', []);
    fixture.componentRef.setInput('emptyMessage', 'Sin resultados');

    await fixture.whenStable();

    expect(element.querySelector('tbody')?.textContent)
      .toContain('Sin resultados');

    expect(element.querySelectorAll('tbody button').length)
      .toBe(0);
  });

  // 7. Verificar el estado de carga.
  it('should display skeleton rows when loading', async () => {
    fixture.componentRef.setInput('loading', true);

    await fixture.whenStable();

    expect(element.querySelectorAll('tbody tr.animate-pulse').length)
      .toBe(5);

    expect(element.querySelector('table')?.getAttribute('aria-busy'))
      .toBe('true');

    expect(element.querySelectorAll('tbody button').length)
      .toBe(0);

    fixture.componentRef.setInput('loading', false);

    await fixture.whenStable();

    expect(element.querySelectorAll('tbody tr.animate-pulse').length)
      .toBe(0);

    expect(element.querySelector('table')?.getAttribute('aria-busy'))
      .toBe('false');

    expect(element.querySelectorAll('tbody tr').length)
      .toBe(2);
  });

  // 8. Verificar el estado de error.
  it('should display the provided error message', async () => {
    fixture.componentRef.setInput(
      'errorMessage',
      'Error al cargar los registros'
    );

    await fixture.whenStable();

    const alert = element.querySelector('[role="alert"]');

    expect(alert).not.toBeNull();
    expect(alert?.textContent)
      .toContain('Error al cargar los registros');

    expect(element.querySelectorAll('tbody button').length)
      .toBe(0);
  });

  // 9. Verificar la acción View.
  it('should emit the view action with the correct row', () => {
    const listener = vi.fn();
    component.actionTriggered.subscribe(listener);

    const buttons =
      element.querySelectorAll<HTMLButtonElement>('tbody tr:first-child button');

    expect(buttons.length).toBe(2);
    expect(buttons[0].textContent).toContain('Ver');

    buttons[0].click();

    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalledWith({
      action: 'view',
      row: testRows[0],
    });
  });

  // 10. Verificar la acción Delete.
  it('should emit the delete action with the correct row', () => {
    const listener = vi.fn();
    component.actionTriggered.subscribe(listener);

    const buttons =
      element.querySelectorAll<HTMLButtonElement>('tbody tr:nth-child(2) button');

    expect(buttons.length).toBe(2);
    expect(buttons[1].textContent).toContain('Eliminar');

    buttons[1].click();

    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalledWith({
      action: 'delete',
      row: testRows[1],
    });
  });

  // 11. Verificar la reutilización con otros tipos.
  it('should support different data structures', async () => {
    const productFixture =
      TestBed.createComponent(Table<TestProduct>);

    const products: TestProduct[] = [
      {
        code: 'P001',
        product: 'Monitor',
        price: 500,
      },
    ];

    const productColumns: TableColumn[] = [
      { key: 'code', header: 'Código' },
      { key: 'product', header: 'Producto' },
      { key: 'price', header: 'Precio' },
    ];

    productFixture.componentRef.setInput('rows', products);
    productFixture.componentRef.setInput('columns', productColumns);

    await productFixture.whenStable();

    const productElement = productFixture.nativeElement as HTMLElement;

    expect(productElement.querySelector('thead')?.textContent)
      .toContain('Producto');

    expect(productElement.querySelector('tbody')?.textContent)
      .toContain('Monitor');

    expect(productElement.querySelector('tbody')?.textContent)
      .toContain('500');
  });
});