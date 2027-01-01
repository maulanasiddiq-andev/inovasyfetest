import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccessDenial } from './access-denial';

describe('AccessDenial', () => {
  let component: AccessDenial;
  let fixture: ComponentFixture<AccessDenial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccessDenial],
    }).compileComponents();

    fixture = TestBed.createComponent(AccessDenial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
