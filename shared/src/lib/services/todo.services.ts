import { Injectable } from '@angular/core';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private todos: Todo[] = [];
  private storageKey = 'todo-app-todos';

  constructor() {
    this.loadFromStorage();

    // Sincroniza entre tabs
    window.addEventListener('storage', (event) => {
      if (event.key === this.storageKey) {
        this.loadFromStorage();
      }
    });
  }

  getAllTodos(): Todo[] {
    return [...this.todos];
  }

  getTodoById(id: string): Todo | undefined {
    return this.todos.find((todo) => todo.id === id);
  }

  addTodo(todo: Omit<Todo, 'id'>): Todo {
    const newTodo: Todo = {
      ...todo,
      id: this.generateId(),
    };

    this.todos.push(newTodo);
    this.saveToStorage();
    return newTodo;
  }

  updateTodo(id: string, updates: Partial<Todo>): Todo | undefined {
    const index = this.todos.findIndex((todo) => todo.id === id);

    if (index === -1) return undefined;

    this.todos[index] = { ...this.todos[index], ...updates };
    this.saveToStorage();
    return this.todos[index];
  }

  deleteTodo(id: string): boolean {
    const index = this.todos.findIndex((todo) => todo.id === id);

    if (index === -1) return false;

    this.todos.splice(index, 1);
    this.saveToStorage();
    return true;
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        this.todos = JSON.parse(stored);

        // Garante que as datas são recriadas como objetos Date
        this.todos = this.todos.map((todo) => ({
          ...todo,
          createdAt: new Date(todo.createdAt),
        }));
      }
    } catch (error) {
      console.error('Erro ao carregar do localStorage:', error);
      this.todos = [];
    }
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.todos));

      window.dispatchEvent(
        new StorageEvent('storage', {
          key: this.storageKey,
          newValue: JSON.stringify(this.todos),
        }),
      );
    } catch (error) {
      console.error('Erro ao salvar no localStorage:', error);
    }
  }
}
