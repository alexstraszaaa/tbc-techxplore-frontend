import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Stepper, StepList, Step, StepPanels, StepPanel } from 'primeng/stepper';
import { SuccessPage } from '../success-page/success-page';
import { catchError, finalize, tap } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { DeclarationService } from '../../services/declaration.service';
import { SelectPeriodComponent } from './select-period/select-period';
import { DeclarationDetailsComponent } from './declaration-details/declaration-details';

@Component({
  selector: 'app-new-declaration',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    Stepper,
    StepList,
    Step,
    StepPanels,
    StepPanel,
    SuccessPage,
    SelectPeriodComponent,
    DeclarationDetailsComponent,
  ],
  templateUrl: './new-declaration.html',
  styleUrl: './new-declaration.scss',
})
export class NewDeclaration implements OnInit {
  declarationForm!: FormGroup;
  activeStep: number = 1;
  isCreating = false;
  creationError = '';
  declarationId: number | null = null;

  monthOptions = [
    { label: 'January', value: 1 },
    { label: 'February', value: 2 },
    { label: 'March', value: 3 },
    { label: 'April', value: 4 },
    { label: 'May', value: 5 },
    { label: 'June', value: 6 },
    { label: 'July', value: 7 },
    { label: 'August', value: 8 },
    { label: 'September', value: 9 },
    { label: 'October', value: 10 },
    { label: 'November', value: 11 },
    { label: 'December', value: 12 },
  ];

  yearOptions: { label: string; value: number }[] = [];
  declarationTypes = [
    { label: 'Monthly', value: 'monthly' },
    { label: 'Quarterly', value: 'quarterly' },
    { label: 'Annual', value: 'annual' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private declarationService: DeclarationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.initializeYearOptions();
  }

  private initializeYearOptions(): void {
    const startYear = 2017;
    const endYear = 2030;
    const totalYears = endYear - startYear + 1;
    this.yearOptions = Array.from({ length: totalYears }, (_, index) => {
      const year = startYear + index;
      return { label: year.toString(), value: year };
    });
  }

  private initializeForm(): void {
    this.declarationForm = this.fb.group({
      month: [null, Validators.required],
      year: [null, Validators.required],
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

  public onBack(): void {
    if (this.activeStep > 1) {
      this.activeStep--;
    } else {
      this.router.navigate(['/accounts/declaration']);
    }
  }

  public onContinueToDetails(): void {
    const periodControls = ['month', 'year'];
    const periodInvalid = periodControls.some((control) => this.declarationForm.get(control)?.invalid);

    if (periodInvalid) {
      periodControls.forEach((control) => this.declarationForm.get(control)?.markAsTouched());
      return;
    }

    const payload = {
      month: this.declarationForm.get('month')?.value,
      year: this.declarationForm.get('year')?.value,
    };

    this.creationError = '';
    this.isCreating = true;

    this.declarationService
      .createDeclaration(payload)
      .pipe(
        tap((response) => {
          this.creationError = '';
          this.declarationId = response?.id ?? null;
          this.isCreating = false;
          this.activeStep = 2;
          window.scrollTo({ top: 0, behavior: 'smooth' });
          this.cdr.detectChanges();
        }),
        catchError((error) => {
          this.creationError = 'Could not start declaration. Please try again.';
          this.isCreating = false;
          this.cdr.detectChanges();
          return throwError(() => error);
        }),
        finalize(() => {
          this.isCreating = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe();
  }

  public onSubmit(): void {
    if (this.declarationForm.valid) {
      this.activeStep = 3;
    } else {
      Object.keys(this.declarationForm.controls).forEach(key => {
        this.declarationForm.get(key)?.markAsTouched();
      });
      this.activeStep = 2;
    }
  }

  public onFinish(): void {
    this.router.navigate(['/accounts/declaration']);
  }
}
