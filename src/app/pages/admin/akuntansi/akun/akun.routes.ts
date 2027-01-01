import { Routes } from "@angular/router";
import { AkunList } from "./akun-list/akun-list";
import { RoleModulName } from "../../../../core/enums/role-modul-name";
import { permissionGuard } from "../../../../core/guards/permission-guard";
import { authGuard } from "../../../../core/guards/auth-guard";
import { FeatureName } from "../../../../core/enums/feature-name";

export const routes: Routes = [
  {
    path: '',
    canActivate: [authGuard, permissionGuard],
    component: AkunList,
    data: {
      allowedPermissions: [RoleModulName.DaftarAkun],
      requiredFeatures: [FeatureName.Akun],
    },
  },
];