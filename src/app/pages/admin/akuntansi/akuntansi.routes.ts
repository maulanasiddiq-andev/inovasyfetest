import { Routes } from "@angular/router";
import { permissionGuard } from "../../../core/guards/permission-guard";
import { authGuard } from "../../../core/guards/auth-guard";

export const routes: Routes = [
  {
    path: 'akun',
    canActivate: [authGuard, permissionGuard],
    loadChildren: () => import('./akun/akun.routes').then(m => m.routes)
  },
];