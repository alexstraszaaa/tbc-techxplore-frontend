import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeclarationReview } from './declaration-review';

describe('DeclarationReview', () => {
  let component: DeclarationReview;
  let fixture: ComponentFixture<DeclarationReview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeclarationReview]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeclarationReview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
