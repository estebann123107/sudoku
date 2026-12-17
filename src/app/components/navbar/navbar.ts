import { ChangeDetectionStrategy, Component, model, output } from '@angular/core';

export type NavSection = 'jugar' | 'reto-diario' | 'estadisticas' | 'como-jugar';
export type LanguageCode = 'ES' | 'EN';

export interface NavItem {
  readonly id: NavSection;
  readonly label: string;
}

export const DESKTOP_NAV_ITEMS: readonly NavItem[] = [
  { id: 'jugar', label: 'Jugar' },
  { id: 'reto-diario', label: 'Reto diario' },
  { id: 'estadisticas', label: 'Estadísticas' },
  { id: 'como-jugar', label: 'Cómo jugar' },
];

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {
  readonly navItems = DESKTOP_NAV_ITEMS;

  /** Sección activa en la barra de navegación. */
  readonly activeSection = model<NavSection>('jugar');

  /** Código de idioma mostrado en el selector circular. */
  readonly language = model<LanguageCode>('ES');

  /** Se emite al hacer clic en el logotipo para volver al inicio. */
  readonly brandClick = output<void>();

  selectSection(section: NavSection): void {
    this.activeSection.set(section);
  }

  toggleLanguage(): void {
    this.language.update((current) => (current === 'ES' ? 'EN' : 'ES'));
  }

  onBrandClick(): void {
    this.activeSection.set('jugar');
    this.brandClick.emit();
  }
}
