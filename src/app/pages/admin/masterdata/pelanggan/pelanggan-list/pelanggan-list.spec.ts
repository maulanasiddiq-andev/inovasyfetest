import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PelangganList } from './pelanggan-list';

describe('PelangganList', () => {
  let component: PelangganList;
  let fixture: ComponentFixture<PelangganList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PelangganList],
    }).compileComponents();

    fixture = TestBed.createComponent(PelangganList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
