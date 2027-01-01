import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { authGuard } from './core/guards/auth-guard';
import { Home } from './pages/home/home';
import { AccessDenial } from './pages/access-denial/access-denial';
import { NotFound } from './pages/not-found/not-found';
import { ServerError } from './pages/server-error/server-error';

export const routes: Routes = [
  {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'home',
        canActivate: [authGuard],
        component: Home
    },
    {
        path: 'admin',
        canActivate: [authGuard],
        loadChildren: () => import('./pages/admin/admin.routes').then(m => m.routes)
    },
    {
        path: 'access-denial', component: AccessDenial
    },
    {
        path: 'not-found', component: NotFound
    },
    {
        path: 'server-error', component: ServerError
    },
    {
        path: '**', redirectTo: 'not-found', pathMatch: 'full'
    }
];
