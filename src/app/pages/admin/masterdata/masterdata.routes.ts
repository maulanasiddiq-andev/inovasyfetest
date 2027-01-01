import { Routes } from "@angular/router";
import { permissionGuard } from "../../../core/guards/permission-guard";
import { authGuard } from "../../../core/guards/auth-guard";

export const routes: Routes = [
  {
    path: 'pelanggan',
    canActivate: [authGuard, permissionGuard],
    loadChildren: () => import('./pelanggan/pelanggan.routes').then(m => m.routes)
  },
];