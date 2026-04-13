import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarHuespedes } from './listar-huespedes';

describe('ListarHuespedes', () => {
  let component: ListarHuespedes;
  let fixture: ComponentFixture<ListarHuespedes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListarHuespedes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListarHuespedes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
