import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { DeclarationDetailsComponent } from './declaration-details';

describe('DeclarationDetailsComponent', () => {
  let component: DeclarationDetailsComponent;
  let fixture: ComponentFixture<DeclarationDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeclarationDetailsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DeclarationDetailsComponent);
    component = fixture.componentInstance;
    component.form = new FormGroup({
      inventoryShortage: new FormControl(null),
      expenseWithoutBusinessPurpose: new FormControl(null),
      otherNonBusinessExpense: new FormControl(null),
      exemptDistributions: new FormControl(null),
      creditFromForeignTax: new FormControl(null),
      creditFromArticle309: new FormControl(null),
      requiredField: new FormControl('', Validators.required),
      minlengthField: new FormControl('a', Validators.minLength(2)),
      patternField: new FormControl('abc', Validators.pattern(/^\d+$/)),
      minField: new FormControl(-1, Validators.min(0)),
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

  it('should emit submit event', () => {
    const submitSpy = vi.spyOn(component.submit, 'emit');

    component.onSubmit();

    expect(submitSpy).toHaveBeenCalledTimes(1);
  });

  it('should detect invalid touched field', () => {
    const field = component.form.get('requiredField');
    field?.markAsTouched();

    expect(component.isFieldInvalid('requiredField')).toBe(true);
  });

  it('should return required validation message', () => {
    const field = component.form.get('requiredField');
    field?.markAsTouched();
    field?.updateValueAndValidity();

    expect(component.getErrorMessage('requiredField')).toBe('This field is required');
  });

  it('should return minlength validation message', () => {
    expect(component.getErrorMessage('minlengthField')).toBe('Minimum length is 2');
  });

  it('should return pattern validation message', () => {
    expect(component.getErrorMessage('patternField')).toBe('Invalid format');
  });

  it('should return min validation message', () => {
    expect(component.getErrorMessage('minField')).toBe('Minimum value is 0');
  });
});
