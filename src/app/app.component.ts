import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatToolbarModule, MatButtonModule, MatIconModule],
  template: `
    <mat-toolbar class="glass-header">
      <span class="logo-text">Entity Table App</span>
      <span class="spacer"></span>
      
      <button mat-icon-button (click)="toggleTheme()" [attr.aria-label]="'Toggle dark mode'">
        <mat-icon>{{ isDarkTheme() ? 'light_mode' : 'dark_mode' }}</mat-icon>
      </button>
    </mat-toolbar>

    <div class="main-content-slot">
      <router-outlet />
    </div>
  `,
  styles: [`
    .glass-header {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 64px;
      z-index: 1000;
      box-sizing: border-box;
      padding: 0 24px;
      background: var(--header-bg) !important;
      backdrop-filter: blur(16px) webkit-backdrop-filter(16px);
      border-bottom: 1px solid var(--header-border);
      color: var(--text-primary) !important;
      transition: background 0.4s ease, border 0.4s ease;
    }

    .logo-text {
      font-weight: 500;
      font-size: 18px;
      letter-spacing: 0.5px;
    }

    .spacer { flex: 1 1 auto; }
    .main-content-slot { padding-top: 88px; }
  `]
})
export class AppComponent {
  isDarkTheme = signal<boolean>(false);

  toggleTheme(): void {
    this.isDarkTheme.update(mode => !mode);
    
    if (this.isDarkTheme()) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }
}