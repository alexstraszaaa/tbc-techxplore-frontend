import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeclarationHistory } from './declaration-history';

describe('DeclarationHistory', () => {
  let component: DeclarationHistory;
  let fixture: ComponentFixture<DeclarationHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeclarationHistory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeclarationHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
