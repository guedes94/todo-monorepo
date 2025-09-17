import { Routes } from '@angular/router';
import { TodosComponent } from './todos/todos.component';
import { AdminTodosComponent } from './admin-todos/admin-todos.component';

export const routes: Routes = [
  { path: '', component: TodosComponent },
  { path: 'admin', component: AdminTodosComponent },
  { path: '**', redirectTo: '' },
];
