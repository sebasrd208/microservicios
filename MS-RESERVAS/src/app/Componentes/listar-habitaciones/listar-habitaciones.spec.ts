import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarHabitaciones } from './listar-habitaciones';

describe('ListarHabitaciones', () => {
  let component: ListarHabitaciones;
  let fixture: ComponentFixture<ListarHabitaciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListarHabitaciones]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListarHabitaciones);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
