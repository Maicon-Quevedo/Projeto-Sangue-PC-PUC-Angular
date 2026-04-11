import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BolsasSangues } from './bolsas-sangues';

describe('BolsasSangues', () => {
  let component: BolsasSangues;
  let fixture: ComponentFixture<BolsasSangues>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BolsasSangues],
    }).compileComponents();

    fixture = TestBed.createComponent(BolsasSangues);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
