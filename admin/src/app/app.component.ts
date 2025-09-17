import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1>Todo App - Admin</h1>
        <p>Gerir todas as tarefas do sistema</p>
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
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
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
        margin: 0;
        opacity: 0.9;
      }

      .app-main {
        padding: 2rem;
        max-width: 1400px;
        margin: 0 auto;
      }
    `,
  ],
})
export class AppComponent {}
