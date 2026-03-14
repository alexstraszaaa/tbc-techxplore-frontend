import { Routes } from '@angular/router';

export const declarationRoutes: Routes = [
  {
    path: 'declaration',
    pathMatch: 'full',
    loadComponent: () => import('./container/declaration').then((c) => c.Declaration),
  },
  {
    path: 'declaration/:declarationId/pay',
    loadComponent: () => import('./components/pay-tax/pay-tax').then((c) => c.PayTax),
  },
  {
    path: 'new-declaration',
    loadComponent: () => import('./components/new-declaration/new-declaration').then((c) => c.NewDeclaration),
  },
  {
    path: 'manage-templates',
    loadComponent: () => import('./components/manage-templates/manage-templates').then((c) => c.ManageTemplates),
  },
  {
    path: 'entrepreneur-status',
    loadComponent: () =>
      import('../entrepreneur-status/entrepreneur-status').then((c) => c.EntrepreneurStatus),
  },
  {
    path: 'declaration-history',
    loadComponent: () => import('./components/declaration-history/declaration-history').then((c) => c.DeclarationHistory),
  }
];
