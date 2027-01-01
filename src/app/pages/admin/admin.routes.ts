import { Routes } from "@angular/router";
import { authGuard } from "../../core/guards/auth-guard";
import { permissionGuard } from "../../core/guards/permission-guard";

export const routes: Routes = [
  {
    path: 'akuntansi',
    canActivate: [authGuard, permissionGuard],
    loadChildren: () => import('./akuntansi/akuntansi.routes').then(m => m.routes)
  },
  {
    path: 'masterdata',
    canActivate: [authGuard, permissionGuard],
    loadChildren: () => import('./masterdata/masterdata.routes').then(m => m.routes)
  }
];