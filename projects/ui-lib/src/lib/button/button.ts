import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  computed,
} from '@angular/core';

/** Variantes visuales disponibles para el botón. */
export type ButtonVariant = 'primary' | 'secondary' | 'danger';

/** Tamaños disponibles para el botón. */
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Button {
  /** Texto que se muestra dentro del botón. */
  readonly label = input<string>('Botón');

  /** Variante visual del botón. */
  readonly variant = input<ButtonVariant>('primary');

  /** Tamaño del botón. */
  readonly size = input<ButtonSize>('md');

  /** Indica si el botón está deshabilitado. */
  readonly disabled = input<boolean>(false);

  /** Indica si el botón está en estado de carga. */
  readonly loading = input<boolean>(false);

  /** Evento emitido cuando se pulsa el botón. */
  readonly clicked = output<void>();

  /** Calcula las clases CSS según la variante y el tamaño. */
  readonly buttonClasses = computed(() => {
    const variants = {
      primary: 'bg-green-600 hover:bg-green-700 text-white',
      secondary: 'bg-slate-600 hover:bg-slate-700 text-white',
      danger: 'bg-red-600 hover:bg-red-700 text-white',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    };

    return `${variants[this.variant()]} ${sizes[this.size()]}`;
  });

  /** Emite el evento si el botón está habilitado y no está cargando. */
  onClick(): void {
    if (this.disabled() || this.loading()) {
      return;
    }

    this.clicked.emit();
  }
}