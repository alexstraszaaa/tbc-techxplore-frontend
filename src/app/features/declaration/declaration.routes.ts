import { Routes } from '@angular/router';

export const declarationRoutes: Routes = [
  {
    path: 'declaration',
    loadComponent: () => import('./container/declaration').then((c) => c.Declaration),
  },
];
