import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BaseResponse } from '../models/wrappers/base-response';
import { Tenant } from '../models/masterdata/tenant';

@Injectable({ providedIn: 'root' })
export class TenantService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}tenant/`;

  getTenantLogin(): Observable<BaseResponse<Tenant>> {
    return this.http.get<BaseResponse<Tenant>>(`${this.apiUrl}getlogin`);
  }
}