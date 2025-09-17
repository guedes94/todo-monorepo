import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'lib-shared-todo-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="todo-list">
      <div
        *ngFor="let todo of todos"
        class="todo-item"
        [class.completed]="todo.completed"
      >
        <div class="todo-content">
          <h3 class="todo-title">{{ todo.title }}</h3>
          <p class="todo-description">{{ todo.description }}</p>
          <div class="todo-meta">
            <span class="priority priority-{{ todo.priority }}">
              {{ getPriorityText(todo.priority) }}
            </span>
            <span class="date">
              {{ todo.createdAt | date: 'dd/MM/yyyy HH:mm' }}
            </span>
          </div>
        </div>

        <div class="todo-actions">
          <button
            *ngIf="showComplete"
            (click)="onToggleComplete.emit(todo.id)"
            class="btn btn-complete"
          >
            {{ todo.completed ? 'Desfazer' : 'Completar' }}
          </button>

          <button
            *ngIf="showEdit"
            (click)="onEdit.emit(todo)"
            class="btn btn-edit"
          >
            Editar
          </button>

          <button
            *ngIf="showDelete"
            (click)="onDelete.emit(todo.id)"
            class="btn btn-delete"
          >
            Apagar
          </button>
        </div>
      </div>

      <div *ngIf="todos.length === 0" class="empty-state">
        Nenhuma tarefa encontrada
      </div>
    </div>
  `,
  styles: [
    `
      .todo-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .todo-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem;
        border: 1px solid #ddd;
        border-radius: 8px;
        background: white;
      }

      .todo-item.completed {
        opacity: 0.7;
        background: #f8f9fa;
      }

      .todo-content {
        flex: 1;
      }

      .todo-title {
        margin: 0 0 0.5rem 0;
        color: #333;
      }

      .todo-item.completed .todo-title {
        text-decoration: line-through;
      }

      .todo-description {
        margin: 0 0 0.5rem 0;
        color: #666;
      }

      .todo-meta {
        display: flex;
        gap: 1rem;
        font-size: 0.875rem;
        color: #999;
      }

      .priority {
        padding: 0.25rem 0.5rem;
        border-radius: 4px;
        font-weight: bold;
      }

      .priority-low {
        background-color: #d4edda;
        color: #155724;
      }

      .priority-medium {
        background-color: #fff3cd;
        color: #856404;
      }

      .priority-high {
        background-color: #f8d7da;
        color: #721c24;
      }

      .todo-actions {
        display: flex;
        gap: 0.5rem;
      }

      .btn {
        padding: 0.5rem 1rem;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.875rem;
      }

      .btn-complete {
        background-color: #28a745;
        color: white;
      }

      .btn-edit {
        background-color: #ffc107;
        color: black;
      }

      .btn-delete {
        background-color: #dc3545;
        color: white;
      }

      .empty-state {
        text-align: center;
        padding: 2rem;
        color: #999;
        font-style: italic;
      }
    `,
  ],
})
export class TodoListComponent {
  @Input() todos: Todo[] = [];
  @Input() showComplete = true;
  @Input() showEdit = true;
  @Input() showDelete = true;

  @Output() onToggleComplete = new EventEmitter<string>();
  @Output() onEdit = new EventEmitter<Todo>();
  @Output() onDelete = new EventEmitter<string>();

  getPriorityText(priority: string): string {
    const priorities = {
      low: 'Baixa',
      medium: 'Média',
      high: 'Alta',
    };
    return priorities[priority as keyof typeof priorities] || priority;
  }
}
