import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  TodoFormComponent,
  TodoListComponent,
  Todo,
  TodoService,
} from 'shared';

@Component({
  selector: 'app-admin-todos',
  standalone: true,
  imports: [CommonModule, TodoFormComponent, TodoListComponent],
  template: `
    <div class="admin-container">
      <div class="admin-header">
        <h2>Gestão de Tarefas - Modo Admin</h2>
        <p>Total de tarefas: {{ todos.length }}</p>
      </div>

      <div class="admin-content">
        <div class="list-section">
          <lib-shared-todo-list
            [todos]="todos"
            [showComplete]="true"
            [showEdit]="true"
            [showDelete]="true"
            (onToggleComplete)="toggleComplete($event)"
            (onEdit)="startEdit($event)"
            (onDelete)="deleteTodo($event)"
          />
        </div>

        <div class="edit-section" *ngIf="editingTodo">
          <h3>Editar Tarefa</h3>
          <lib-shared-todo-form
            [todo]="editingTodo"
            (onSubmitTodo)="updateTodo($event)"
            (onCancel)="cancelEdit()"
          />
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .admin-container {
        background: white;
        border-radius: 12px;
        padding: 2rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      }

      .admin-header {
        text-align: center;
        margin-bottom: 2rem;
      }

      .admin-header h2 {
        color: #333;
        margin: 0 0 0.5rem 0;
      }

      .admin-header p {
        color: #666;
        margin: 0;
      }

      .admin-content {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 2rem;
      }

      .list-section,
      .edit-section {
        background: #f8f9fa;
        padding: 1.5rem;
        border-radius: 8px;
      }

      .edit-section h3 {
        margin: 0 0 1rem 0;
        color: #495057;
      }

      @media (max-width: 1024px) {
        .admin-content {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class AdminTodosComponent {
  todos: Todo[] = [];
  editingTodo: Todo | null = null;

  constructor(private todoService: TodoService) {
    this.loadTodos();
  }

  loadTodos() {
    this.todos = this.todoService.getAllTodos();
  }

  toggleComplete(id: string) {
    const todo = this.todoService.getTodoById(id);
    if (todo) {
      this.todoService.updateTodo(id, { completed: !todo.completed });
      this.loadTodos();
    }
  }

  startEdit(todo: Todo) {
    this.editingTodo = { ...todo };
  }

  updateTodo(updates: Partial<Todo>) {
    if (this.editingTodo) {
      this.todoService.updateTodo(this.editingTodo.id, updates);
      this.loadTodos();
      this.cancelEdit();
    }
  }

  deleteTodo(id: string) {
    if (confirm('Tem certeza que deseja apagar esta tarefa?')) {
      this.todoService.deleteTodo(id);
      this.loadTodos();
      this.cancelEdit();
    }
  }

  cancelEdit() {
    this.editingTodo = null;
  }
}
