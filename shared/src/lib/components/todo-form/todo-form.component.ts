import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Todo } from '../../models/todo.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-shared-todo-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="todoForm" (ngSubmit)="onSubmit()" class="todo-form">
      <div class="form-group">
        <label for="title">Título *</label>
        <input
          type="text"
          id="title"
          formControlName="title"
          class="form-control"
          placeholder="Digite o título"
        />
        <div
          *ngIf="
            todoForm.get('title')?.invalid && todoForm.get('title')?.touched
          "
          class="error"
        >
          Título é obrigatório
        </div>
      </div>

      <div class="form-group">
        <label for="description">Descrição</label>
        <textarea
          id="description"
          formControlName="description"
          class="form-control"
          placeholder="Digite a descrição"
          rows="3"
        ></textarea>
      </div>

      <div class="form-group">
        <label for="priority">Prioridade</label>
        <select id="priority" formControlName="priority" class="form-control">
          <option value="low">Baixa</option>
          <option value="medium">Média</option>
          <option value="high">Alta</option>
        </select>
      </div>

      <div class="form-actions">
        <button
          type="button"
          class="btn btn-secondary"
          (click)="onCancel.emit()"
          *ngIf="isEditMode"
        >
          Cancelar
        </button>
        <button
          type="submit"
          class="btn btn-primary"
          [disabled]="todoForm.invalid"
        >
          {{ isEditMode ? 'Atualizar' : 'Criar' }} Todo
        </button>
      </div>
    </form>
  `,
  styles: [
    `
      .todo-form {
        max-width: 500px;
        margin: 0 auto;
      }

      .form-group {
        margin-bottom: 1rem;
      }

      label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: bold;
      }

      .form-control {
        width: 100%;
        padding: 0.5rem;
        border: 1px solid #ccc;
        border-radius: 4px;
      }

      .error {
        color: #dc3545;
        font-size: 0.875rem;
        margin-top: 0.25rem;
      }

      .form-actions {
        display: flex;
        gap: 1rem;
        justify-content: flex-end;
      }

      .btn {
        padding: 0.5rem 1rem;
        border: none;
        border-radius: 4px;
        cursor: pointer;
      }

      .btn-primary {
        background-color: #007bff;
        color: white;
      }

      .btn-secondary {
        background-color: #6c757d;
        color: white;
      }

      .btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    `,
  ],
})
export class TodoFormComponent {
  @Input() todo?: Todo;
  @Output() onSubmitTodo = new EventEmitter<Partial<Todo>>();
  @Output() onCancel = new EventEmitter<void>();

  todoForm: FormGroup;
  isEditMode = false;

  constructor(private fb: FormBuilder) {
    this.todoForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      priority: ['medium'],
    });
  }

  ngOnInit() {
    if (this.todo) {
      this.isEditMode = true;
      this.todoForm.patchValue({
        title: this.todo.title,
        description: this.todo.description,
        priority: this.todo.priority,
      });
    }
  }

  onSubmit() {
    if (this.todoForm.valid) {
      this.onSubmitTodo.emit(this.todoForm.value);
    }
  }
}
