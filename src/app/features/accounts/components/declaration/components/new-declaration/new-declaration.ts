import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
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
import { PrefillSummaryComponent } from './prefill-summary/prefill-summary';

@Component({
  selector: 'app-new-declaration',
  standalone: true,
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
    PrefillSummaryComponent
  ],
  templateUrl: './new-declaration.html',
  styleUrl: './new-declaration.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewDeclaration implements OnInit {
  declarationForm!: FormGroup;
  activeStep: number = 1;
  isCreating = false;
  isPrefilling = false;
  creationError = '';
  prefillError = '';
  declarationId: number | null = null;
  prefillData: any = null;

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
      businessName: ['', [Validators.minLength(2)]],
      taxId: ['', [Validators.pattern(/^\d{9,15}$/)]],
      totalRevenue: [0, [Validators.min(0)]],
      totalExpenses: [0, [Validators.min(0)]],
      netProfit: [{ value: 0, disabled: true }],
      vatCollected: [0, [Validators.min(0)]],
      vatPaid: [0, [Validators.min(0)]],
      declarationType: [null],
      // Manual fields when missing from prefill
      inventoryShortage: [null, [Validators.min(0)]],
      expenseWithoutBusinessPurpose: [null, [Validators.min(0)]],
      otherNonBusinessExpense: [null, [Validators.min(0)]],
      exemptDistributions: [null, [Validators.min(0)]],
      creditFromForeignTax: [null, [Validators.min(0)]],
      creditFromArticle309: [null, [Validators.min(0)]],

      // Profit distribution
      dividendFromPreReformEarnings: [null, [Validators.min(0)]],
      dividendAfterSpecialStatusLoss: [null, [Validators.min(0)]],
      dividendFromInternationalCompanyStatus: [null, [Validators.min(0)]],
      dividendFromInvestmentCompanyToNonResident: [null, [Validators.min(0)]],
      totalDividend: [null, [Validators.min(0)]],
      permanentEstablishmentProfitWithdrawal: [null, [Validators.min(0)]],
      totalDistributed: [null, [Validators.min(0)]],
      tP_RelatedParty_MarketPriceExceedsRevenue: [null, [Validators.min(0)]],
      tP_RelatedParty_ExpenseExceedsMarketPrice: [null, [Validators.min(0)]],
      tP_ExemptParty_MarketPriceExceedsRevenue: [null, [Validators.min(0)]],
      tP_ExemptParty_ExpenseExceedsMarketPrice: [null, [Validators.min(0)]],
      tP_ControlledTransactionCorrection: [null, [Validators.min(0)]],
      transferPricingTotal: [null, [Validators.min(0)]],

      // Non-business expenses
      undocumentedExpense: [null, [Validators.min(0)]],
      nonBusinessTotal: [null, [Validators.min(0)]],

      // Payments to exempt parties
      debtSecurityPurchaseFromExemptParty: [null, [Validators.min(0)]],
      penaltyPaidToExemptParty: [null, [Validators.min(0)]],
      advancePaidToExemptParty: [null, [Validators.min(0)]],
      loanOrClaimAcquisitionFromExemptParty: [null, [Validators.min(0)]],
      claimTransferLossToExemptParty: [null, [Validators.min(0)]],
      capitalContributionOrSharePurchaseInNonResident: [null, [Validators.min(0)]],
      loanToIndividualOrNonResidentPartner: [null, [Validators.min(0)]],
      bankLoanToQualifyingPartner: [null, [Validators.min(0)]],
      paymentsToExemptPartiesTotal: [null, [Validators.min(0)]],

      // Free supply and shortages
      otherFreeSupply: [null, [Validators.min(0)]],
      freeSupplyTotal: [null, [Validators.min(0)]],

      // Excess representation expense
      actualRepresentationExpense: [null, [Validators.min(0)]],
      annualSalaryFund: [null, [Validators.min(0)]],
      annualRevenue: [null, [Validators.min(0)]],
      allowedLimit: [null, [Validators.min(0)]],
      excessAmount: [null, [Validators.min(0)]],

      // Loan and capital ledger
      loansGrantedOpeningBalance: [null, [Validators.min(0)]],
      loansGrantedIncrease: [null, [Validators.min(0)]],
      loansGrantedIncreaseFromRevaluation: [null, [Validators.min(0)]],
      loansGrantedDecrease: [null, [Validators.min(0)]],
      loansGrantedDecreaseFromRevaluation: [null, [Validators.min(0)]],
      loansGrantedClosingBalance: [null, [Validators.min(0)]],

      loansReceivedOpeningBalance: [null, [Validators.min(0)]],
      loansReceivedIncrease: [null, [Validators.min(0)]],
      loansReceivedIncreaseFromRevaluation: [null, [Validators.min(0)]],
      loansReceivedDecrease: [null, [Validators.min(0)]],
      loansReceivedDecreaseFromRevaluation: [null, [Validators.min(0)]],
      loansReceivedClosingBalance: [null, [Validators.min(0)]],

      companyCapitalOpeningBalance: [null, [Validators.min(0)]],
      companyCapitalIncrease: [null, [Validators.min(0)]],
      companyCapitalDecrease: [null, [Validators.min(0)]],
      companyCapitalClosingBalance: [null, [Validators.min(0)]],

      capitalInOtherCompanyOpeningBalance: [null, [Validators.min(0)]],
      capitalInOtherCompanyIncrease: [null, [Validators.min(0)]],
      capitalInOtherCompanyDecrease: [null, [Validators.min(0)]],
      capitalInOtherCompanyClosingBalance: [null, [Validators.min(0)]],

      // Tax computation
      totalTaxableBase: [null, [Validators.min(0)]],
      netTaxableAmount: [null, [Validators.min(0)]],
      taxRate: [null, [Validators.min(0)]],
      grossTaxLiability: [null, [Validators.min(0)]],
      creditFromOldSystem: [null, [Validators.min(0)]],
      totalCredits: [null, [Validators.min(0)]],
      taxAfterCredits: [null, [Validators.min(0)]],
      recoveredFromSecurityOrClaimSale: [null, [Validators.min(0)]],
      recoveredFromLoanOrAdvanceReturn: [null, [Validators.min(0)]],
      recoveredFromDepositGuaranteeRelease: [null, [Validators.min(0)]],
      recoveredFromAuditCorrection: [null, [Validators.min(0)]],
      totalTaxReduction: [null, [Validators.min(0)]],
      taxDue: [null, [Validators.min(0)]],
      taxRefund: [null, [Validators.min(0)]],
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
      .createDeclaration(payload, this.declarationService.defaultCompanyId)
      .pipe(
        tap(() => {
          this.creationError = '';
          // Prefer the id returned by the API; fall back to service default
          this.declarationId = this.declarationService.defaultDeclarationId;
          this.isCreating = false;
          this.prefillError = '';
          this.activeStep = 2; 
          window.scrollTo({ top: 0, behavior: 'smooth' });
          if (this.declarationId) {
            this.fetchPrefillFromBank(this.declarationId);
          }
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

  private fetchPrefillFromBank(declarationId: number): void {
    this.isPrefilling = true;
    this.prefillError = '';
    this.prefillData = null;

    this.declarationService
      .prefillFromBank(declarationId ?? this.declarationService.defaultDeclarationId)
      .pipe(
        tap((data) => {
          this.prefillData = data;
          this.patchPrefillData(data);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          this.cdr.detectChanges();
        }),
        catchError((error) => {
          this.prefillError = 'Could not prefill from bank. Please retry.';
          this.cdr.detectChanges();
          return throwError(() => error);
        }),
        finalize(() => {
          this.isPrefilling = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe();
  }

  public retryPrefill(): void {
    if (this.declarationId) {
      this.fetchPrefillFromBank(this.declarationId);
    }
  }

  private patchPrefillData(data: any): void {
    if (!data) return;

    const pd = data.profitDistribution ?? {};
    const nonBusiness = data.nonBusinessExpenses ?? {};
    const exemptPayments = data.paymentsToExemptParties ?? {};
    const freeSupply = data.freeSupplyAndShortages ?? {};
    const excess = data.excessRepresentationExpense ?? {};
    const ledger = data.loanAndCapitalLedger ?? {};
    const taxComp = data.taxComputation ?? {};

    const patchPayload: Record<string, any> = {
      // Free supply and shortages
      inventoryShortage: freeSupply.inventoryShortage ?? null,
      otherFreeSupply: freeSupply.otherFreeSupply ?? null,
      freeSupplyTotal: freeSupply.total ?? null,

      // Non-business expenses
      undocumentedExpense: nonBusiness.undocumentedExpense ?? null,
      expenseWithoutBusinessPurpose: nonBusiness.expenseWithoutBusinessPurpose ?? null,
      otherNonBusinessExpense: nonBusiness.otherNonBusinessExpense ?? null,
      nonBusinessTotal: nonBusiness.total ?? null,

      // Profit distribution
      dividendFromPreReformEarnings: pd.dividendFromPreReformEarnings ?? null,
      dividendAfterSpecialStatusLoss: pd.dividendAfterSpecialStatusLoss ?? null,
      dividendFromInternationalCompanyStatus: pd.dividendFromInternationalCompanyStatus ?? null,
      dividendFromInvestmentCompanyToNonResident: pd.dividendFromInvestmentCompanyToNonResident ?? null,
      totalDividend: pd.totalDividend ?? null,
      permanentEstablishmentProfitWithdrawal: pd.permanentEstablishmentProfitWithdrawal ?? null,
      totalDistributed: pd.totalDistributed ?? null,
      tP_RelatedParty_MarketPriceExceedsRevenue: pd.tP_RelatedParty_MarketPriceExceedsRevenue ?? null,
      tP_RelatedParty_ExpenseExceedsMarketPrice: pd.tP_RelatedParty_ExpenseExceedsMarketPrice ?? null,
      tP_ExemptParty_MarketPriceExceedsRevenue: pd.tP_ExemptParty_MarketPriceExceedsRevenue ?? null,
      tP_ExemptParty_ExpenseExceedsMarketPrice: pd.tP_ExemptParty_ExpenseExceedsMarketPrice ?? null,
      tP_ControlledTransactionCorrection: pd.tP_ControlledTransactionCorrection ?? null,
      transferPricingTotal: pd.transferPricingTotal ?? null,

      // Payments to exempt parties
      debtSecurityPurchaseFromExemptParty: exemptPayments.debtSecurityPurchaseFromExemptParty ?? null,
      penaltyPaidToExemptParty: exemptPayments.penaltyPaidToExemptParty ?? null,
      advancePaidToExemptParty: exemptPayments.advancePaidToExemptParty ?? null,
      loanOrClaimAcquisitionFromExemptParty: exemptPayments.loanOrClaimAcquisitionFromExemptParty ?? null,
      claimTransferLossToExemptParty: exemptPayments.claimTransferLossToExemptParty ?? null,
      capitalContributionOrSharePurchaseInNonResident: exemptPayments.capitalContributionOrSharePurchaseInNonResident ?? null,
      loanToIndividualOrNonResidentPartner: exemptPayments.loanToIndividualOrNonResidentPartner ?? null,
      bankLoanToQualifyingPartner: exemptPayments.bankLoanToQualifyingPartner ?? null,
      paymentsToExemptPartiesTotal: exemptPayments.total ?? null,

      // Excess representation expense
      actualRepresentationExpense: excess.actualRepresentationExpense ?? null,
      annualSalaryFund: excess.annualSalaryFund ?? null,
      annualRevenue: excess.annualRevenue ?? null,
      allowedLimit: excess.allowedLimit ?? null,
      excessAmount: excess.excessAmount ?? null,

      // Loan and capital ledger
      loansGrantedOpeningBalance: ledger.loansGranted?.openingBalance ?? null,
      loansGrantedIncrease: ledger.loansGranted?.increase ?? null,
      loansGrantedIncreaseFromRevaluation: ledger.loansGranted?.increaseFromRevaluation ?? null,
      loansGrantedDecrease: ledger.loansGranted?.decrease ?? null,
      loansGrantedDecreaseFromRevaluation: ledger.loansGranted?.decreaseFromRevaluation ?? null,
      loansGrantedClosingBalance: ledger.loansGranted?.closingBalance ?? null,

      loansReceivedOpeningBalance: ledger.loansReceived?.openingBalance ?? null,
      loansReceivedIncrease: ledger.loansReceived?.increase ?? null,
      loansReceivedIncreaseFromRevaluation: ledger.loansReceived?.increaseFromRevaluation ?? null,
      loansReceivedDecrease: ledger.loansReceived?.decrease ?? null,
      loansReceivedDecreaseFromRevaluation: ledger.loansReceived?.decreaseFromRevaluation ?? null,
      loansReceivedClosingBalance: ledger.loansReceived?.closingBalance ?? null,

      companyCapitalOpeningBalance: ledger.companyCapital?.openingBalance ?? null,
      companyCapitalIncrease: ledger.companyCapital?.increase ?? null,
      companyCapitalDecrease: ledger.companyCapital?.decrease ?? null,
      companyCapitalClosingBalance: ledger.companyCapital?.closingBalance ?? null,

      capitalInOtherCompanyOpeningBalance: ledger.capitalInOtherCompany?.openingBalance ?? null,
      capitalInOtherCompanyIncrease: ledger.capitalInOtherCompany?.increase ?? null,
      capitalInOtherCompanyDecrease: ledger.capitalInOtherCompany?.decrease ?? null,
      capitalInOtherCompanyClosingBalance: ledger.capitalInOtherCompany?.closingBalance ?? null,

      // Tax computation
      exemptDistributions: taxComp.exemptDistributions ?? null,
      totalTaxableBase: taxComp.totalTaxableBase ?? null,
      netTaxableAmount: taxComp.netTaxableAmount ?? null,
      taxRate: taxComp.taxRate ?? null,
      grossTaxLiability: taxComp.grossTaxLiability ?? null,
      creditFromOldSystem: taxComp.creditFromOldSystem ?? null,
      creditFromForeignTax: taxComp.creditFromForeignTax ?? null,
      creditFromArticle309: taxComp.creditFromArticle309 ?? null,
      totalCredits: taxComp.totalCredits ?? null,
      taxAfterCredits: taxComp.taxAfterCredits ?? null,
      recoveredFromSecurityOrClaimSale: taxComp.recoveredFromSecurityOrClaimSale ?? null,
      recoveredFromLoanOrAdvanceReturn: taxComp.recoveredFromLoanOrAdvanceReturn ?? null,
      recoveredFromDepositGuaranteeRelease: taxComp.recoveredFromDepositGuaranteeRelease ?? null,
      recoveredFromAuditCorrection: taxComp.recoveredFromAuditCorrection ?? null,
      totalTaxReduction: taxComp.totalTaxReduction ?? null,
      taxDue: taxComp.taxDue ?? null,
      taxRefund: taxComp.taxRefund ?? null,
    };

    this.declarationForm.patchValue(patchPayload);
  }

  public onSubmit(): void {
    console.log('onSubmit called, form valid:', this.declarationForm.valid, 'declarationId:', this.declarationId);
    if (this.declarationForm.valid && this.declarationId) {
      this.activeStep = 4;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      console.log('Form invalid or no declarationId, marking fields touched');
      Object.keys(this.declarationForm.controls).forEach(key => {
        this.declarationForm.get(key)?.markAsTouched();
      });
      this.activeStep = 3;
    }
  }

  public onFinish(): void {
    this.router.navigate(['/accounts/declaration']);
  }
}
