import { Routes } from "@angular/router";
import { PelangganList } from "./pelanggan-list/pelanggan-list";
import { RoleModulName } from "../../../../core/enums/role-modul-name";
import { permissionGuard } from "../../../../core/guards/permission-guard";
import { authGuard } from "../../../../core/guards/auth-guard";
import { FeatureName } from "../../../../core/enums/feature-name";

export const routes: Routes = [
  {
    path: '',
    component: PelangganList,
    canActivate: [authGuard, permissionGuard],
    data: {
        allowedPermissions: [RoleModulName.DaftarPelanggan],
        requiredFeatures: [FeatureName.DataPelanggan],
    }
  },
];