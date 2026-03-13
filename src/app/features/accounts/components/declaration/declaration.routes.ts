import { Routes } from '@angular/router';

export const declarationRoutes: Routes = [
  {
    path: 'declaration',
    loadComponent: () => import('./container/declaration').then((c) => c.Declaration),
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
    path: 'declaration-history',
    loadComponent: () => import('./components/declaration-history/declaration-history').then((c) => c.DeclarationHistory),
  }
];
