import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { SelectPeriodComponent } from './select-period';

describe('SelectPeriodComponent', () => {
  let component: SelectPeriodComponent;
  let fixture: ComponentFixture<SelectPeriodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectPeriodComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectPeriodComponent);
    component = fixture.componentInstance;
    component.form = new FormGroup({
      month: new FormControl<number | null>(null, Validators.required),
      year: new FormControl<number | null>(null, Validators.required),
    });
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

  it('should emit continue event', () => {
    const continueSpy = vi.spyOn(component.continue, 'emit');

    component.onContinue();

    expect(continueSpy).toHaveBeenCalledTimes(1);
  });

  it('should detect invalid touched field', () => {
    const monthControl = component.form.get('month');
    monthControl?.markAsTouched();

    expect(component.isFieldInvalid('month')).toBe(true);
  });

  it('should return false for untouched invalid field', () => {
    expect(component.isFieldInvalid('year')).toBe(false);
  });
});
