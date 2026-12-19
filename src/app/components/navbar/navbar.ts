import { ChangeDetectionStrategy, Component, HostListener, model, output, signal } from '@angular/core';

export type NavSection = 'jugar' | 'reto-diario' | 'estadisticas' | 'como-jugar';
export type AccountAction = 'login' | 'register';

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

  readonly accountMenuOpen = signal(false);

  /** Se emite al hacer clic en el logotipo para volver al inicio. */
  readonly brandClick = output<void>();
  readonly accountAction = output<AccountAction>();

  selectSection(section: NavSection): void {
    this.activeSection.set(section);
  }

  toggleAccountMenu(): void {
    this.accountMenuOpen.update((open) => !open);
  }

  selectAccountAction(action: AccountAction): void {
    this.accountMenuOpen.set(false);
    this.accountAction.emit(action);
  }

  @HostListener('document:click')
  closeAccountMenu(): void {
    this.accountMenuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.accountMenuOpen.set(false);
  }

  onBrandClick(): void {
    this.activeSection.set('jugar');
    this.brandClick.emit();
  }
}
