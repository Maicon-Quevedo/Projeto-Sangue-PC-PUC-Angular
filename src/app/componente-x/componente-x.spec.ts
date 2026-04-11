import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponenteX } from './componente-x';

describe('ComponenteX', () => {
  let component: ComponenteX;
  let fixture: ComponentFixture<ComponenteX>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponenteX],
    }).compileComponents();

    fixture = TestBed.createComponent(ComponenteX);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
