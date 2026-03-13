import { Routes } from '@angular/router';
import { accountRoutes } from './features/accounts/accounts.routes';
import { authRoutes } from './core/auth/auth.routes';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    ...authRoutes,
    ...accountRoutes
];
