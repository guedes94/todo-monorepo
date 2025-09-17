import { Injectable } from '@angular/core';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root',
})
export class TodoStorageService {
  private storageKey = 'todo-app-data';
  private data: { todos: Todo[] } = { todos: [] };

  constructor() {
    this.loadData();
  }

  getTodos(): Todo[] {
    return [...this.data.todos];
  }

  saveTodos(todos: Todo[]): void {
    this.data.todos = todos;
    this.saveData();
  }

  private loadData(): void {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        this.data = JSON.parse(stored);

        this.data.todos = this.data.todos.map((todo) => ({
          ...todo,
          createdAt: new Date(todo.createdAt),
        }));
      }
    } catch (error) {
      console.error('Error loading data:', error);
      this.data = { todos: [] };
    }
  }

  private saveData(): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.data));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  }
}
