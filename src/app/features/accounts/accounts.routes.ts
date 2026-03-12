import { Routes } from '@angular/router';

export const accountRoutes: Routes = [
  {
    path: 'accounts',
    loadComponent: () => import('./container/accounts').then((c) => c.Accounts),
    children: [
      { path: '', redirectTo: 'declaration', pathMatch: 'full' },
      {
        path: 'declaration',
        loadComponent: () =>
          import('./components/declaration/container/declaration').then((c) => c.Declaration),
      },
    ],
  },
];
