import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAuto } from './admin-auto';

describe('AdminAuto', () => {
  let component: AdminAuto;
  let fixture: ComponentFixture<AdminAuto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAuto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminAuto);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
