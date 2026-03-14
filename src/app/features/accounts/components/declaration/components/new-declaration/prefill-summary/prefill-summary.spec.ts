import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormGroup, FormControl } from '@angular/forms';

import { PrefillSummaryComponent } from './prefill-summary';

describe('PrefillSummaryComponent', () => {
  let component: PrefillSummaryComponent;
  let fixture: ComponentFixture<PrefillSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrefillSummaryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PrefillSummaryComponent);
    component = fixture.componentInstance;
    component.form = new FormGroup({
      totalDistributed: new FormControl(null),
    });
    component.prefillData = null;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit back event', () => {
    const backSpy = vi.spyOn(component.back, 'emit');

    component.onBack();

    expect(backSpy).toHaveBeenCalledTimes(1);
  });

  it('should emit retry event', () => {
    const retrySpy = vi.spyOn(component.retry, 'emit');

    component.onRetry();

    expect(retrySpy).toHaveBeenCalledTimes(1);
  });

  it('should emit continue event', () => {
    const continueSpy = vi.spyOn(component.continue, 'emit');

    component.onContinue();

    expect(continueSpy).toHaveBeenCalledTimes(1);
  });
});
