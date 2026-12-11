import { Component, HostListener, signal } from '@angular/core';
import { profile } from '../../data/portfolio-data';

type Theme = 'dark' | 'light';

const STORAGE_KEY = 'portfolio-theme';
const THEME_COLORS: Record<Theme, string> = {
  dark: '#0b0f14',
  light: '#f4f7fa',
};

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly profile = profile;

  protected readonly links = [
    { href: '#sobre', label: 'sobre' },
    { href: '#projetos', label: 'projetos' },
    { href: '#stack', label: 'stack' },
    { href: '#certificacoes', label: 'certificações' },
    { href: '#contato', label: 'contato' },
  ];

  protected readonly theme = signal<Theme>(this.currentTheme());
  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeMenu();
  }

  @HostListener('window:resize')
  protected onResize(): void {
    if (window.innerWidth > 820) {
      this.closeMenu();
    }
  }

  protected toggleTheme(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    document.documentElement.dataset['theme'] = next;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', THEME_COLORS[next]);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // localStorage indisponível (ex.: preview em arquivo único):
      // o tema vale só para a sessão atual.
    }
  }

  private currentTheme(): Theme {
    return document.documentElement.dataset['theme'] === 'light' ? 'light' : 'dark';
  }
}
