import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LocalStorageService } from './local-storage-service';
import { Tenant } from '../models/masterdata/tenant';
import { TenantService } from './tenant-service';

const DEFAULT_FOOTER_PRINT = '...TERIMAKASIH... <br>powered by inovasy.com';

@Injectable({ providedIn: 'root' })
export class TenantLoginService {
  private readonly tenantService = inject(TenantService);
  private readonly localStorage = inject(LocalStorageService);

  private readonly tenantLoginKey = 'TENANT_INFO';

  // Reactive state signal
  readonly tenant = signal<Tenant>(new Tenant());

  async getLoginTenant(): Promise<Tenant> {
    const jsonHistory = this.localStorage.getItem(this.tenantLoginKey);

    if (jsonHistory) {
      const parsedTenant = this.applyDefaultFooter(JSON.parse(jsonHistory) as Tenant);
      this.tenant.set(parsedTenant);
      return parsedTenant;
    }

    const response = await firstValueFrom(this.tenantService.getTenantLogin());

    if (response.succeeded && response.data) {
      const tenantData = this.applyDefaultFooter(response.data);
      this.localStorage.setItem(this.tenantLoginKey, JSON.stringify(tenantData));
      this.tenant.set(tenantData);
      return tenantData;
    }

    const fallbackTenant = this.applyDefaultFooter(new Tenant());
    this.tenant.set(fallbackTenant);
    return fallbackTenant;
  }

  private applyDefaultFooter(tenant: Tenant): Tenant {
    return {
      ...tenant,
      footerPrintKasir: tenant.footerPrintKasir ?? DEFAULT_FOOTER_PRINT,
    };
  }
}