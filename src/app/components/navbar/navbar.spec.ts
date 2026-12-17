import { TestBed } from '@angular/core/testing';
import { DESKTOP_NAV_ITEMS, Navbar } from './navbar';

describe('Navbar', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
    }).compileComponents();
  });

  it('should create the navbar component', () => {
    const fixture = TestBed.createComponent(Navbar);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render brand logo and all desktop nav items with "Jugar" active by default', async () => {
    const fixture = TestBed.createComponent(Navbar);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand-mark')?.textContent?.trim()).toBe('9');
    expect(compiled.querySelector('.text-brand')?.textContent?.trim()).toBe('Sudoku');

    const navLinks = Array.from(compiled.querySelectorAll('.topbar-nav-link'));
    expect(navLinks.map((el) => el.textContent?.trim())).toEqual(
      DESKTOP_NAV_ITEMS.map((item) => item.label),
    );
    expect(navLinks[0].classList.contains('is-active')).toBe(true);
    expect(navLinks[0].getAttribute('aria-current')).toBe('page');
  });

  it('should update active section when clicking another nav link', async () => {
    const fixture = TestBed.createComponent(Navbar);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const navLinks = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.topbar-nav-link'));

    navLinks[1].click();
    await fixture.whenStable();

    expect(fixture.componentInstance.activeSection()).toBe('reto-diario');
    expect(navLinks[0].classList.contains('is-active')).toBe(false);
    expect(navLinks[1].classList.contains('is-active')).toBe(true);
    expect(navLinks[1].getAttribute('aria-current')).toBe('page');
  });

  it('should toggle language badge between ES and EN', async () => {
    const fixture = TestBed.createComponent(Navbar);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const langButton = compiled.querySelector<HTMLButtonElement>('.badge-lang');
    expect(langButton?.textContent?.trim()).toBe('ES');

    langButton?.click();
    await fixture.whenStable();
    expect(langButton?.textContent?.trim()).toBe('EN');
  });
});
