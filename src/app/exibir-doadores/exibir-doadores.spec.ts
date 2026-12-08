import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExibirDoadores } from './exibir-doadores';

describe('ExibirDoadores', () => {
  let component: ExibirDoadores;
  let fixture: ComponentFixture<ExibirDoadores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExibirDoadores],
    }).compileComponents();

    fixture = TestBed.createComponent(ExibirDoadores);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should list every blood type that exists in the data as a filter', () => {
    const tipos = new Set(component.doadores.map(d => d.tipo));
    tipos.forEach(tipo => expect(component.filtros).toContain(tipo));
  });

  it('should filter donors by blood type', () => {
    component.filtrar('AB-');
    expect(component.doadoresFiltrados.length).toBe(1);
    component.filtrar('Todos');
    expect(component.doadoresFiltrados.length).toBe(component.doadores.length);
  });
});