import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuardarHuespedes } from './guardar-huespedes';

describe('GuardarHuespedes', () => {
  let component: GuardarHuespedes;
  let fixture: ComponentFixture<GuardarHuespedes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuardarHuespedes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GuardarHuespedes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
