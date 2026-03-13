import { Routes } from '@angular/router';
import { declarationRoutes } from './components/declaration/declaration.routes';

export const accountRoutes: Routes = [
  {
    path: 'accounts',
    loadComponent: () => import('./container/accounts').then((c) => c.Accounts),
    children: [
      { path: '', redirectTo: 'declaration', pathMatch: 'full' },
      ...declarationRoutes
    ],
  },
];
