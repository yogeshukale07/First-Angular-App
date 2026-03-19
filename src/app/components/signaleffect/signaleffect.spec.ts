import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Signaleffect } from './signaleffect';

describe('Signaleffect', () => {
  let component: Signaleffect;
  let fixture: ComponentFixture<Signaleffect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Signaleffect],
    }).compileComponents();

    fixture = TestBed.createComponent(Signaleffect);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
