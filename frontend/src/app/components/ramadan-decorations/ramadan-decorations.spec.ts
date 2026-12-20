import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RamadanDecorations } from './ramadan-decorations';

describe('RamadanDecorations', () => {
  let component: RamadanDecorations;
  let fixture: ComponentFixture<RamadanDecorations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RamadanDecorations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RamadanDecorations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
