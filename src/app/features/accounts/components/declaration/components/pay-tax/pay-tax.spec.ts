import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { PayTax } from './pay-tax';
import { DeclarationCalculation, DeclarationService } from '../../services/declaration.service';

describe('PayTax', () => {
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

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load calculation on init', () => {
    expect(declarationServiceMock.calculateDeclaration).toHaveBeenCalledWith(2);
    expect(component.calculation?.id).toBe(2);
    expect(component.isLoading).toBe(false);
    expect(component.errorMessage).toBe('');
  });

  it('should set error message when loading calculation fails', () => {
    declarationServiceMock.calculateDeclaration.mockReturnValueOnce(
      throwError(() => new Error('boom')),
    );

    component.loadCalculation(2);

    expect(component.errorMessage).toBe('Unable to load tax overview. Please try again later.');
    expect(component.isLoading).toBe(false);
  });

  it('should format amount', () => {
    expect(component.formatAmount(undefined)).toBe('—');
    expect(component.formatAmount(1234.5)).toBe('1,234.50');
  });

  it('should format rate', () => {
    expect(component.formatRate(undefined)).toBe('—');
    expect(component.formatRate(0.15)).toBe('15%');
  });

  it('should map status label and severity', () => {
    expect(component.getStatusLabel(1)).toBe('Submitted');
    expect(component.getStatusSeverity(1)).toBe('success');
    expect(component.getStatusLabel(999)).toBe('Status 999');
    expect(component.getStatusSeverity(999)).toBe('secondary');
  });

  it('should navigate back from goBack and success finish', () => {
    component.goBack();
    component.onSuccessFinish();

    expect(routerMock.navigate).toHaveBeenCalledWith(['/accounts/declaration']);
    expect(routerMock.navigate).toHaveBeenCalledTimes(2);
  });

  it('should show success state on pay tax', () => {
    component.calculation = calculationMock;

    component.onPayTax();

    expect(component.showSuccess).toBe(true);
    expect(component.successTitle).toBe('Payment Successful');
    expect(component.successMessage).toBe('Your tax has been paid successfully.');
    expect(window.scrollTo).toHaveBeenCalled();
  });

  it('should show success state on add scheduled payment', () => {
    component.calculation = calculationMock;

    component.onAddScheduledPayment();

    expect(component.showSuccess).toBe(true);
    expect(component.successTitle).toBe('Payment Scheduled Successfully');
    expect(component.successMessage).toBe(
      'Your tax has been paid and added to automatic payments successfully.',
    );
  });

  it('should not show success when calculation is missing', () => {
    component.calculation = null;

    component.onPayTax();
    component.onAddScheduledPayment();

    expect(component.showSuccess).toBe(false);
  });
});
