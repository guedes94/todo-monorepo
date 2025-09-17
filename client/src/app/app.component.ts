import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1>Todo App</h1>
        <p>
          {{
            isAdmin
              ? 'Modo Admin - Gerir todas as tarefas'
              : 'Modo Cliente - Criar e Gerir suas tarefas'
          }}
        </p>
        <div class="mode-switcher">
          <button (click)="switchMode(false)" [class.active]="!isAdmin">
            👤 Cliente
          </button>
          <button (click)="switchMode(true)" [class.active]="isAdmin">
            ⚙️ Admin
          </button>
        </div>
      </header>

      <main class="app-main">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [
    `
      .app-container {
        min-height: 100vh;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      }

      .app-header {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        padding: 2rem;
        text-align: center;
        color: white;
      }

      .app-header h1 {
        margin: 0 0 0.5rem 0;
        font-size: 2.5rem;
      }

      .app-header p {
        margin: 0 0 1rem 0;
        opacity: 0.9;
      }

      .mode-switcher {
        display: flex;
        gap: 1rem;
        justify-content: center;
      }

      .mode-switcher button {
        padding: 0.5rem 1rem;
        border: 2px solid rgba(255, 255, 255, 0.3);
        background: transparent;
        color: white;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.3s;
        font-weight: bold;
      }

      .mode-switcher button.active {
        background: rgba(255, 255, 255, 0.2);
        border-color: white;
      }

      .mode-switcher button:hover {
        background: rgba(255, 255, 255, 0.1);
      }

      .app-main {
        padding: 2rem;
        max-width: 1200px;
        margin: 0 auto;
      }
    `,
  ],
})
export class AppComponent {
  isAdmin = false;

  constructor(private router: Router) {
    // Verificar se está em modo admin pela URL
    this.isAdmin = this.router.url === '/admin';
  }

  switchMode(adminMode: boolean) {
    this.isAdmin = adminMode;
    if (adminMode) {
      this.router.navigate(['/admin']);
    } else {
      this.router.navigate(['/']);
    }
  }
}
