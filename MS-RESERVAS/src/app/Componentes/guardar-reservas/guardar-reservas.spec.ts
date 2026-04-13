import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuardarReservas } from './guardar-reservas';

describe('GuardarReservas', () => {
  let component: GuardarReservas;
  let fixture: ComponentFixture<GuardarReservas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuardarReservas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GuardarReservas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
