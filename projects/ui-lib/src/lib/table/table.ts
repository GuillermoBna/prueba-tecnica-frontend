import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';

import { Button } from '../button/button';

/** Define una columna de la tabla. */
export interface TableColumn {
  key: string;
  header: string;
}

/** Representa una acción realizada sobre una fila. */
export interface TableAction<T> {
  action: 'view' | 'delete';
  row: T;
}

@Component({
  selector: 'ui-table',
  standalone: true,
  imports: [Button],
  templateUrl: './table.html',
  styleUrl: './table.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Table<T extends object> {
  /** Registros que se muestran en la tabla. */
  readonly rows = input<T[]>([]);

  /** Configuración de las columnas. */
  readonly columns = input<TableColumn[]>([]);

  /** Indica si los registros están cargando. */
  readonly loading = input<boolean>(false);

  /** Mensaje mostrado cuando no existen registros. */
  readonly emptyMessage = input<string>(
    'No se encontraron registros'
  );

  /** Mensaje mostrado cuando ocurre un error. */
  readonly errorMessage = input<string | null>(null);

  /** Evento emitido al ejecutar una acción sobre una fila. */
  readonly actionTriggered = output<TableAction<T>>();

  /**
 * Obtiene el valor de una celda según su columna.
 * @param row Registro correspondiente a la fila.
 * @param key Propiedad del registro que se desea mostrar.
 * @returns Valor de la celda convertido en texto.
 */
  getCellValue(row: T, key: string): string {
    const value: unknown = row[key as keyof T];

    if (value === null || value === undefined) {
      return '—';
    }

    return String(value);
  }

  /**
 * Emite la acción y el registro correspondiente.
 * @param action Acción solicitada por el usuario.
 * @param row Registro sobre el que se realiza la acción.
 */
  onAction(action: 'view' | 'delete', row: T): void {
    this.actionTriggered.emit({ action, row });
  }
}