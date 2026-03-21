import { Routes } from '@angular/router';
import { TaskListComponent } from  './components/task-list/task-list.component';
import { TaskFormComponent } from './components/task-form/task-form.component';
import {Login} from './components/login/login';
import { Register } from './components/register/register';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
{path : '', component: TaskListComponent, canActivate:[authGuard]},
{path : 'add', component: TaskFormComponent, canActivate:[authGuard]},
{path: 'edit/:id', component:TaskFormComponent, canActivate:[authGuard]},

{path: 'login',component:Login},
{path: 'register',component:Register},

{path:'**', redirectTo:''}

];
