import { Routes } from '@angular/router';
import { declarationRoutes } from './features/declaration/declaration.routes';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'declaration',
        pathMatch: 'full'
    },
    ...declarationRoutes
];
