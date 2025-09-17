import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoService } from '../../../../shared/src/lib/services/todo.services';
import { TodoListComponent } from '../../../../shared/src/lib/components/todo-list/todo-list.component';
import { TodoFormComponent } from '../../../../shared/src/lib/components/todo-form/todo-form.component';
import { Todo } from '../../../../shared/src/lib/models/todo.model';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [CommonModule, TodoFormComponent, TodoListComponent],
  template: `
    <div class="todos-container">
      <div class="todos-header">
        <h2>Minhas Tarefas</h2>
      </div>

      <div class="todos-content">
        <div class="create-section">
          <h3>Criar Nova Tarefa</h3>
          <lib-shared-todo-form (onSubmitTodo)="createTodo($event)" />
        </div>

        <div class="list-section">
          <h3>Suas Tarefas ({{ todos.length }})</h3>
          <lib-shared-todo-list
            [todos]="todos"
            [showDelete]="false"
            [showEdit]="false"
            (onToggleComplete)="toggleComplete($event)"
          />
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .todos-container {
        background: white;
        border-radius: 12px;
        padding: 2rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      }

      .todos-header {
        text-align: center;
        margin-bottom: 2rem;
      }

      .todos-header h2 {
        color: #333;
        margin: 0;
      }

      .todos-content {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
      }

      .create-section,
      .list-section {
        background: #f8f9fa;
        padding: 1.5rem;
        border-radius: 8px;
      }

      .create-section h3,
      .list-section h3 {
        margin: 0 0 1rem 0;
        color: #495057;
      }

      @media (max-width: 768px) {
        .todos-content {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class TodosComponent {
  todos: Todo[] = [];

  constructor(private todoService: TodoService) {
    this.loadTodos();
  }

  loadTodos() {
    this.todos = this.todoService.getAllTodos();
  }

  createTodo(todoData: Partial<Todo>) {
    this.todoService.addTodo({
      title: todoData.title!,
      description: todoData.description || '',
      priority: todoData.priority || 'medium',
      completed: false,
      createdAt: new Date(),
    });

    this.loadTodos();
  }

  toggleComplete(id: string) {
    const todo = this.todoService.getTodoById(id);
    if (todo) {
      this.todoService.updateTodo(id, { completed: !todo.completed });
      this.loadTodos();
    }
  }
}
