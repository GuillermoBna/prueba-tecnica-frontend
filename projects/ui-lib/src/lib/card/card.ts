import { ChangeDetectionStrategy, Component, input, output, computed } from '@angular/core';

/** Estilos de elevación disponibles para la tarjeta. */
export type CardElevation = 'flat' | 'raised' | 'outlined';
@Component({
  selector: 'ui-card',
  standalone: true,
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Card {
  /** Título principal de la tarjeta. */
  readonly title = input<string>('Tarjeta');

  /** Subtítulo opcional de la tarjeta. */
  readonly subtitle = input<string | null>(null);

  /** Estilo de elevación de la tarjeta. */
  readonly elevation = input<CardElevation>('flat');

  /** Evento emitido al pulsar el encabezado. */
  readonly headerClicked = output<void>();

  /** Calcula las clases CSS según la elevación de la tarjeta. */
readonly cardClasses = computed(() => {
  const elevations = {
    flat: 'shadow-none',
    raised: 'shadow-xl shadow-black/40',
    outlined: 'border border-slate-600',
  };

  return elevations[this.elevation()];
});

  /** Emite el evento del encabezado. */
  onHeaderClick(): void {
    this.headerClicked.emit();
  }
}


