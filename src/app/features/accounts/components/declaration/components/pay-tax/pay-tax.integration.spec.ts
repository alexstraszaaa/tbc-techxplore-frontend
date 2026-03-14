import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { By } from '@angular/platform-browser';
import { of, throwError } from 'rxjs';

import { PayTax } from './pay-tax';
import { DeclarationCalculation, DeclarationService } from '../../services/declaration.service';
import { SuccessPage } from '../success-page/success-page';

describe('PayTax Integration', () => {
  let component: PayTax;
  let fixture: ComponentFixture<PayTax>;

  const routerMock = {
    navigate: vi.fn(),
  };

  const declarationServiceMock = {
    calculateDeclaration: vi.fn(),
  };

  const activatedRouteMock = {
    snapshot: {
      paramMap: {
        get: vi.fn().mockReturnValue('2'),
      },
    },
  };

  const calculationMock: DeclarationCalculation = {
    id: 2,
    companyId: 1,
    companyName: 'Acme LLC',
    month: 7,
    year: 2026,
    status: 1,
    createdAt: '2026-08-10T00:00:00.000Z',
    profitDistribution: {
      dividendFromPreReformEarnings: 0,
      dividendAfterSpecialStatusLoss: 0,
      dividendFromInternationalCompanyStatus: 0,
      dividendFromInvestmentCompanyToNonResident: 0,
      totalDividend: 0,
      permanentEstablishmentProfitWithdrawal: 0,
      totalDistributed: 0,
      tP_RelatedParty_MarketPriceExceedsRevenue: 0,
      tP_RelatedParty_ExpenseExceedsMarketPrice: 0,
      tP_ExemptParty_MarketPriceExceedsRevenue: 0,
      tP_ExemptParty_ExpenseExceedsMarketPrice: 0,
      tP_ControlledTransactionCorrection: 0,
      transferPricingTotal: 0,
    },
    nonBusinessExpenses: {
      undocumentedExpense: 0,
      expenseWithoutBusinessPurpose: 0,
      otherNonBusinessExpense: 0,
      total: 0,
    },
    paymentsToExemptParties: {
      debtSecurityPurchaseFromExemptParty: 0,
      penaltyPaidToExemptParty: 0,
      advancePaidToExemptParty: 0,
      loanOrClaimAcquisitionFromExemptParty: 0,
      claimTransferLossToExemptParty: 0,
      capitalContributionOrSharePurchaseInNonResident: 0,
      loanToIndividualOrNonResidentPartner: 0,
      bankLoanToQualifyingPartner: 0,
      total: 0,
    },
    freeSupplyAndShortages: {
      inventoryShortage: 0,
      otherFreeSupply: 0,
      total: 0,
    },
    excessRepresentationExpense: {
      actualRepresentationExpense: 0,
      annualSalaryFund: 0,
      annualRevenue: 0,
      allowedLimit: 0,
      excessAmount: 0,
    },
    loanAndCapitalLedger: {
      loansGranted: {
        openingBalance: 0,
        increase: 0,
        increaseFromRevaluation: 0,
        decrease: 0,
        decreaseFromRevaluation: 0,
        closingBalance: 0,
      },
      loansReceived: {
        openingBalance: 0,
        increase: 0,
        increaseFromRevaluation: 0,
        decrease: 0,
        decreaseFromRevaluation: 0,
        closingBalance: 0,
      },
      companyCapital: {
        openingBalance: 0,
        increase: 0,
        decrease: 0,
        closingBalance: 0,
      },
      capitalInOtherCompany: {
        openingBalance: 0,
        increase: 0,
        decrease: 0,
        closingBalance: 0,
      },
    },
    oldSystemTaxCredit: null,
    oldSystemTaxCreditCorrections: [],
    auditBasedTaxReduction: null,
    gamblingTaxComputation: null,
    taxComputation: {
      totalTaxableBase: 1000,
      exemptDistributions: 0,
      netTaxableAmount: 1000,
      taxRate: 0.15,
      grossTaxLiability: 150,
      creditFromOldSystem: 0,
      creditFromForeignTax: 0,
      creditFromArticle309: 0,
      totalCredits: 0,
      taxAfterCredits: 150,
      recoveredFromSecurityOrClaimSale: 0,
      recoveredFromLoanOrAdvanceReturn: 0,
      recoveredFromDepositGuaranteeRelease: 0,
      recoveredFromAuditCorrection: 0,
      totalTaxReduction: 0,
      taxDue: 150,
      taxRefund: 0,
    },
  };

  beforeEach(async () => {
    declarationServiceMock.calculateDeclaration.mockReset();
    declarationServiceMock.calculateDeclaration.mockReturnValue(of(calculationMock));
    routerMock.navigate.mockReset();
    activatedRouteMock.snapshot.paramMap.get.mockReturnValue('2');
    vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);

    await TestBed.configureTestingModule({
      imports: [PayTax],
      providers: [
        { provide: Router, useValue: routerMock },
        { provide: ActivatedRoute, useValue: activatedRouteMock },
        { provide: DeclarationService, useValue: declarationServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PayTax);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should render error banner when calculation loading fails', () => {
    declarationServiceMock.calculateDeclaration.mockReturnValueOnce(
      throwError(() => new Error('boom')),
    );

    component.loadCalculation(2);
    fixture.detectChanges();

    const errorText = fixture.debugElement.query(By.css('.error-text'));
    expect(errorText.nativeElement.textContent).toContain('Unable to load tax overview');
  });

  it('should switch to success-page when Pay Tax button is clicked', () => {
    const payButton = fixture.debugElement.query(By.css('button[label="Pay Tax"]'));
    expect(payButton).toBeTruthy();

    payButton.nativeElement.click();
    fixture.detectChanges();

    expect(component.showSuccess).toBe(true);
    const successComponent = fixture.debugElement.query(By.directive(SuccessPage));
    expect(successComponent).toBeTruthy();
    expect(component.successTitle).toBe('Payment Successful');
  });

  it('should switch to success-page when Add Scheduled Payment button is clicked', () => {
    const addScheduledButton = fixture.debugElement.query(By.css('button[label="Add Scheduled Payment"]'));
    expect(addScheduledButton).toBeTruthy();

    addScheduledButton.nativeElement.click();
    fixture.detectChanges();

    expect(component.showSuccess).toBe(true);
    expect(component.successTitle).toBe('Payment Scheduled Successfully');
  });

  it('should navigate back to declaration page from header back button', () => {
    const backButton = fixture.debugElement.query(By.css('button[label="Back"]'));
    expect(backButton).toBeTruthy();

    backButton.nativeElement.click();

    expect(routerMock.navigate).toHaveBeenCalledWith(['/accounts/declaration']);
  });

  it('should navigate back when success-page finish is emitted', () => {
    component.calculation = calculationMock;
    component.onPayTax();
    fixture.detectChanges();

    const successComponent = fixture.debugElement.query(By.directive(SuccessPage));
    expect(successComponent).toBeTruthy();

    successComponent.componentInstance.finish.emit();

    expect(routerMock.navigate).toHaveBeenCalledWith(['/accounts/declaration']);
  });
});
