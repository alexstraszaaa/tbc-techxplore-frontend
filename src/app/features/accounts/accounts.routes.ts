import { Routes } from '@angular/router';
import { declarationRoutes } from './components/declaration/declaration.routes';
import { authGuard } from '../../core/auth/guards/auth.guard';

export const accountRoutes: Routes = [
  {
    path: 'accounts',
    loadComponent: () => import('./container/accounts').then((c) => c.Accounts),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'declaration', pathMatch: 'full' },
      ...declarationRoutes
    ],
  },
];
