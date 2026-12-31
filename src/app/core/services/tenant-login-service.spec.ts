import { TestBed } from '@angular/core/testing';
import { TenantLoginService } from './tenant-login-service';

describe('TenantLoginService', () => {
  let service: TenantLoginService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TenantLoginService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
