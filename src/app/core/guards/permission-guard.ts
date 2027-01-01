import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { ToastrService } from 'ngx-toastr';
import { ErrorMessage } from '../enums/error-message.enum';

export const permissionGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const toastrService = inject(ToastrService);
  const router = inject(Router);

  const url = state.url;
  const allowedPermissions = route.data['allowedPermissions'];
  const isAuthorized = authService.isAuthorized('Permission', allowedPermissions);

  if (!isAuthorized) {
    toastrService.warning(ErrorMessage.NotAuthorized);
    // Returning a UrlTree is cleaner and avoids race conditions during navigation
    return router.createUrlTree(['/access-denial'], {
      queryParams: { returnUrl: url },
    });
  }

  return true;
};