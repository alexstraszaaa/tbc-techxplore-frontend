import { Routes } from '@angular/router';
import { accountRoutes } from './features/accounts/accounts.routes';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'accounts',
        pathMatch: 'full'
    },
    ...accountRoutes
];
