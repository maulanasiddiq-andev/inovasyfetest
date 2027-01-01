import {
  Component,
  OnInit,
  computed,
  inject,
  signal,
  DestroyRef,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { AuthService } from '../../core/services/auth-service';
import { RoleModulName } from '../../core/enums/role-modul-name';
import { environment } from '../../../environments/environment';
import { homeMenus } from '../../core/config/menu-home';
import { TenantLoginService } from '../../core/services/tenant-login-service';
import { HasPermissionDirective } from '../../core/directives/has-permission';
import { FeatureName } from '../../core/enums/feature-name';

export interface MenuChild {
  title: string;
  description: string;
  link: string;
  roleModulName: RoleModulName;
  recommended: boolean;
  featureName?: FeatureName;
}

export interface MenuGroup {
  category: string;
  color: string;
  checked: boolean;
  children: MenuChild[];
}

export interface FlatMenuItem extends MenuChild {
  category: string;
  color: string;
}

@Component({
  selector: 'app-welcome',
  imports: [ReactiveFormsModule, RouterLink, HasPermissionDirective],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  private readonly authService = inject(AuthService);
  // private readonly dialog = inject(MatDialog);
  private readonly tenantLoginService = inject(TenantLoginService);
  private readonly destroyRef = inject(DestroyRef);

  readonly roleModulName = RoleModulName;
  readonly lastVersion = environment.version;
  readonly categories = 'categories' as const;
  readonly recommendation = 'recommendation' as const;

  readonly menuControl = new FormControl('', { nonNullable: true });

  // State signals
  readonly fullName = signal('');
  readonly menus = signal<MenuGroup[]>([]);
  readonly menuType = signal<'recommendation' | 'categories'>(this.recommendation);
  readonly searchTerm = signal('');

  featureName?: FeatureName;

  // Derived state
  readonly selectedCategories = computed(() =>
    this.menus().filter((menu) => menu.checked)
  );

  readonly recommendedMenus = computed<FlatMenuItem[]>(() =>
    this.menus().flatMap((menu) =>
      menu.children
        .filter((child) => child.recommended === true)
        .map((child) => ({
          ...child,
          category: menu.category,
          color: menu.color,
        }))
    )
  );

  readonly filteredMenu = computed<FlatMenuItem[]>(() => {
    const type = this.menuType();
    const term = this.searchTerm().trim();
    const sourceMenus =
      type === this.recommendation ? this.menus() : this.selectedCategories();

    if (!term) {
      if (type === this.categories) {
        return this.flattenMenus(sourceMenus);
      }
      return [];
    }

    return this.searchMenus(sourceMenus, term);
  });

  ngOnInit(): void {
    this.getUserDetails();
    this.menus.set(
      homeMenus
        .map((menu: MenuGroup) => ({
          ...menu,
          checked: false,
          children: menu.children.filter(
            (child) => !child.featureName || this.authService.hasFeature([child.featureName])
          ),
        }))
        .filter((menu) => menu.children.length > 0)
    );

    this.menuControl.valueChanges
      .pipe(
        debounceTime(100),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((value) => {
        this.searchTerm.set(value);
      });
  }

  changeMenuType(type: 'recommendation' | 'categories'): void {
    this.menuType.set(type);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  selectCategory(category: string): void {
    this.menus.update((currentMenus) =>
      currentMenus.map((menu) =>
        menu.category === category ? { ...menu, checked: !menu.checked } : menu
      )
    );
  }

  // onClickLogout(): void {
  //   const dialogRef = this.dialog.open(LogoutDialogComponent);
  //   dialogRef
  //     .afterClosed()
  //     .pipe(takeUntilDestroyed(this.destroyRef))
  //     .subscribe((result) => {
  //       if (result) {
  //         this.authService.logout();
  //       }
  //     });
  // }

  private getUserDetails(): void {
    this.tenantLoginService.getLoginTenant().then((tenant) => {
      this.fullName.set(`${this.authService.getFullName}, ${tenant.nama}`);
    });
  }

  private flattenMenus(menus: MenuGroup[]): FlatMenuItem[] {
    return menus.flatMap((menu) =>
      menu.children.map((child) => ({
        ...child,
        category: menu.category,
        color: menu.color,
      }))
    );
  }

  private searchMenus(menus: MenuGroup[], rawQuery: string): FlatMenuItem[] {
    const escapedQuery = rawQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escapedQuery, 'i');
    const loweredValue = rawQuery.toLowerCase();
    const results: FlatMenuItem[] = [];

    for (const menu of menus) {
      for (const child of menu.children) {
        const loweredTitle = child.title.toLowerCase();

        if (loweredTitle.includes(loweredValue)) {
          const match = child.title.match(regex);
          const highlighted = match
            ? child.title.replace(
                regex,
                `<span class='text-primary'>${match[0]}</span>`
              )
            : child.title;

          results.push({
            ...child,
            title: highlighted,
            category: menu.category,
            color: menu.color,
          });
        } else if (this.isKeywordMatchMenu(loweredValue, loweredTitle)) {
          const splitTitle = child.title.split('');
          let fromIndex = 0;

          for (const char of loweredValue) {
            const keyIndex = loweredTitle.indexOf(char, fromIndex);
            if (keyIndex !== -1) {
              splitTitle[keyIndex] = `<span class='text-primary'>${splitTitle[keyIndex]}</span>`;
              fromIndex = keyIndex + 1;
            }
          }

          results.push({
            ...child,
            title: splitTitle.join(''),
            category: menu.category,
            color: menu.color,
          });
        }
      }
    }

    return results;
  }

  private isKeywordMatchMenu(key: string, title: string): boolean {
    let remainingTitle = title.toLowerCase();

    for (const char of key) {
      const keyIndex = remainingTitle.indexOf(char);
      if (keyIndex === -1) return false;
      remainingTitle = remainingTitle.slice(keyIndex + 1);
    }

    return true;
  }
}