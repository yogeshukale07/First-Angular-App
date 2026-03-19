import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () => {
            return import('./home/home').then((m) => m.Home);
        }
    },
    {
        path: 'todos',
        loadComponent: () => {
            return import('./todos/todos').then((m) => m.TodoComponent);
        }
    },
    {
        path: 'switch',
        loadComponent: () => {
            return import('./components/switch-demo/switch-demo').then((m) => m.SwitchDemo)
        }
    },
    {
        path: 'forloop',
        loadComponent: () => {
            return import('./components/forloop/forloop').then((m) => m.Forloop)
        }
    },
    {
        path: 'signaleffect',
        loadComponent: () => {
            return import('./components/signaleffect/signaleffect').then((m) => m.Signaleffect)
        }
    },
    {
        path: 'computedsignal',
        loadComponent: () => {
            return import('./components/computed-signal/computed-signal').then((m) => m.ComputedSignal);
        }
    },
    {
        path: 'todo',
        loadComponent: () => {
            return import('./components/todo-list/todo-list').then((m) => m.TodoList);
        }
    }

];
