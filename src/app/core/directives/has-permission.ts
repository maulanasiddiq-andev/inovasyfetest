import {
  Directive,
  TemplateRef,
  ViewContainerRef,
  effect,
  inject,
  input,
} from '@angular/core';
import { AuthService } from '../services/auth-service';

@Directive({
  selector: '[appHasPermission]',
})
export class HasPermissionDirective {
  private readonly viewContainerRef = inject(ViewContainerRef);
  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly authService = inject(AuthService);

  readonly appHasPermission = input.required<string[]>();

  private hasView = false;

  constructor() {
    effect(() => {
      const permissions = this.appHasPermission();
      const isAuthorized = this.authService.isAuthorized('Permission', permissions);

      if (isAuthorized && !this.hasView) {
        this.viewContainerRef.createEmbeddedView(this.templateRef);
        this.hasView = true;
      } else if (!isAuthorized && this.hasView) {
        this.viewContainerRef.clear();
        this.hasView = false;
      }
    });
  }
}

@Directive({
  selector: '[appHasPermissionExcept]',
})
export class HasExceptPermissionDirective {
  private readonly viewContainerRef = inject(ViewContainerRef);
  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly authService = inject(AuthService);

  readonly appHasPermissionExcept = input.required<string[]>();

  private hasView = false;

  constructor() {
    effect(() => {
      const permissions = this.appHasPermissionExcept();
      const isAuthorized = this.authService.isAuthorized('Permission', permissions);

      if (!isAuthorized && !this.hasView) {
        this.viewContainerRef.createEmbeddedView(this.templateRef);
        this.hasView = true;
      } else if (isAuthorized && this.hasView) {
        this.viewContainerRef.clear();
        this.hasView = false;
      }
    });
  }
}