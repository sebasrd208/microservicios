import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuardarHabitaciones } from './guardar-habitaciones';

describe('GuardarHabitaciones', () => {
  let component: GuardarHabitaciones;
  let fixture: ComponentFixture<GuardarHabitaciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuardarHabitaciones]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GuardarHabitaciones);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
