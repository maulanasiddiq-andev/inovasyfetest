import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { ToastrService } from 'ngx-toastr';
import { ErrorMessage } from '../enums/error-message.enum';

export const permissionGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const toastrService = inject(ToastrService);
  const router = inject(Router);

  const deny = (message: string) => {
    toastrService.warning(message);
    return router.createUrlTree(['/access-denial'], {
      queryParams: { returnUrl: state.url },
    });
  };

  // 1. Does the tenant's plan include this feature?
  if (!authService.hasFeature(route.data['requiredFeatures'])) {
    return deny(ErrorMessage.FeatureNotAvailable);
  }

  // 2. Does the user's role allow it?
  if (!authService.isAuthorized('Permission', route.data['allowedPermissions'])) {
    return deny(ErrorMessage.NotAuthorized);
  }

  return true;
};