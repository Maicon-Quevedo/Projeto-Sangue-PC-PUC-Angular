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
});
