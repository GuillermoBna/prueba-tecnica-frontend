import { ChangeDetectionStrategy, Component, input, output, model } from '@angular/core';

/** Representa una opción del selector. */
export interface SelectOption {
  label: string;
  value: string;
}

@Component({
  selector: 'ui-select',
  standalone: true,
  imports: [],
  templateUrl: './select.html',
  styleUrl: './select.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Select {
  /** Contador compartido entre las instancias del componente. */
  private static nextId = 0;

  /** Identificador único del selector. */
  protected readonly selectId = `ui-select-${++Select.nextId}`;

  /** Opciones disponibles en el selector. */
  readonly options = input<SelectOption[]>([]);

  /** Etiqueta descriptiva del selector. */
  readonly label = input<string>('Seleccionar');

  /** Texto mostrado cuando no hay una selección. */
  readonly placeholder = input<string>('Seleccione una opción');

  /** Indica si las opciones están cargando. */
  readonly loading = input<boolean>(false);

  /** Indica si el selector está deshabilitado. */
  readonly disabled = input<boolean>(false);

  /** Valor seleccionado con comunicación bidireccional. */
  readonly value = model<string | null>(null);

  /** Evento emitido cuando se selecciona una opción. */
  readonly selectionChange = output<SelectOption>();

  /**
   * Actualiza el valor y emite la opción seleccionada.
   * @param selectedValue Valor seleccionado por el usuario.
   */
  onSelectionChange(selectedValue: string): void {
    if (this.disabled() || this.loading()) {
      return;
    }

    const selectedOption = this.options().find((option) => option.value === selectedValue);

    if (selectedOption) {
      this.value.set(selectedOption.value);
      this.selectionChange.emit(selectedOption);
    }
  }
}
