import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { Stepper, StepList, Step, StepPanels, StepPanel } from 'primeng/stepper';
import { DeclarationReview } from '../declaration-review/declaration-review';
import { SuccessPage } from '../success-page/success-page';

@Component({
  selector: 'app-new-declaration',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    InputNumberModule,
    SelectModule,
    ButtonModule,
    Stepper,
    StepList,
    Step,
    StepPanels,
    StepPanel,
    DeclarationReview,
    SuccessPage,
  ],
  templateUrl: './new-declaration.html',
  styleUrl: './new-declaration.scss',
})
export class NewDeclaration implements OnInit {
  declarationForm!: FormGroup;
  activeStep: number = 1;
  declarationTypes = [
    { label: 'Monthly', value: 'monthly' },
    { label: 'Quarterly', value: 'quarterly' },
    { label: 'Annual', value: 'annual' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.declarationForm = this.fb.group({
      businessName: ['', [Validators.required, Validators.minLength(2)]],
      taxId: ['', [Validators.required, Validators.pattern(/^\d{9,15}$/)]],
      totalRevenue: [0, [Validators.required, Validators.min(0)]],
      totalExpenses: [0, [Validators.required, Validators.min(0)]],
      netProfit: [{ value: 0, disabled: true }],
      vatCollected: [0, [Validators.required, Validators.min(0)]],
      vatPaid: [0, [Validators.required, Validators.min(0)]],
      declarationType: [null, Validators.required],
    });

    this.declarationForm.get('totalRevenue')?.valueChanges.subscribe(() => {
      this.calculateNetProfit();
    });

    this.declarationForm.get('totalExpenses')?.valueChanges.subscribe(() => {
      this.calculateNetProfit();
    });
  }

  private calculateNetProfit(): void {
    const revenue = this.declarationForm.get('totalRevenue')?.value || 0;
    const expenses = this.declarationForm.get('totalExpenses')?.value || 0;
    this.declarationForm.patchValue({ netProfit: revenue - expenses }, { emitEvent: false });
  }

  public isFieldInvalid(fieldName: string): boolean {
    const field = this.declarationForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  public getErrorMessage(fieldName: string): string {
    const field = this.declarationForm.get(fieldName);
    if (!field || !field.errors) return '';

    if (field.errors['required']) return 'This field is required';
    if (field.errors['minlength']) return `Minimum length is ${field.errors['minlength'].requiredLength}`;
    if (field.errors['pattern']) return 'Invalid format';
    if (field.errors['min']) return `Minimum value is ${field.errors['min'].min}`;

    return '';
  }

  public get formValues() {
    return this.declarationForm.getRawValue();
  }

  public onBack(): void {
    if (this.activeStep > 1) {
      this.activeStep--;
    } else {
      this.router.navigate(['/accounts/declaration']);
    }
  }

  public onContinueToReview(): void {
    if (this.declarationForm.valid) {
      this.activeStep = 2;
    } else {
      Object.keys(this.declarationForm.controls).forEach(key => {
        this.declarationForm.get(key)?.markAsTouched();
      });
    }
  }

  public onSubmit(): void {
    this.activeStep = 3;
  }

  public onSaveAsDraft(): void {
    console.log('Draft saved:', this.declarationForm.getRawValue());
  }

  public onFinish(): void {
    this.router.navigate(['/accounts/declaration']);
  }
}
