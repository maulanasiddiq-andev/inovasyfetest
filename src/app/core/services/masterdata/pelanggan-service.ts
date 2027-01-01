import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { BaseResponse } from '../../models/wrappers/base-response';
import { SearchResponse } from '../../models/wrappers/search-response';
import { Pelanggan } from '../../models/masterdata/pelanggan';

@Service()
export class PelangganService {
  #http = inject(HttpClient);
  apiUrl: string = environment.apiUrl + "akuntansi/akun/";

  getPelanggans(body: any): Observable<BaseResponse<SearchResponse<Pelanggan>>> {
    return this.#http.get<BaseResponse<SearchResponse<Pelanggan>>>(this.apiUrl + 'search', { params: body });
  }

  getPelangganById(pelangganId: string): Observable<BaseResponse<Pelanggan>> {
    return this.#http.get<BaseResponse<Pelanggan>>(this.apiUrl + "getbyid/" + pelangganId);
  }
}
