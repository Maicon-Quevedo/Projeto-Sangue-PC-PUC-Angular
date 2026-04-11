import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoadoresTipo } from './doadores-tipo';

describe('DoadoresTipo', () => {
  let component: DoadoresTipo;
  let fixture: ComponentFixture<DoadoresTipo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoadoresTipo],
    }).compileComponents();

    fixture = TestBed.createComponent(DoadoresTipo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
