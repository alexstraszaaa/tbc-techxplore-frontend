import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';

export interface CreateDeclarationRequest {
  month: number;
  year: number;
}

export interface DeclarationCalculation {
  id: number;
  companyId: number;
  companyName: string;
  month: number;
  year: number;
  status: number;
  createdAt: string;
  profitDistribution: {
    dividendFromPreReformEarnings: number;
    dividendAfterSpecialStatusLoss: number;
    dividendFromInternationalCompanyStatus: number;
    dividendFromInvestmentCompanyToNonResident: number;
    totalDividend: number;
    permanentEstablishmentProfitWithdrawal: number;
    totalDistributed: number;
    tP_RelatedParty_MarketPriceExceedsRevenue: number;
    tP_RelatedParty_ExpenseExceedsMarketPrice: number;
    tP_ExemptParty_MarketPriceExceedsRevenue: number;
    tP_ExemptParty_ExpenseExceedsMarketPrice: number;
    tP_ControlledTransactionCorrection: number;
    transferPricingTotal: number;
  };
  nonBusinessExpenses: {
    undocumentedExpense: number;
    expenseWithoutBusinessPurpose: number;
    otherNonBusinessExpense: number;
    total: number;
  };
  paymentsToExemptParties: {
    debtSecurityPurchaseFromExemptParty: number;
    penaltyPaidToExemptParty: number;
    advancePaidToExemptParty: number;
    loanOrClaimAcquisitionFromExemptParty: number;
    claimTransferLossToExemptParty: number;
    capitalContributionOrSharePurchaseInNonResident: number;
    loanToIndividualOrNonResidentPartner: number;
    bankLoanToQualifyingPartner: number;
    total: number;
  };
  freeSupplyAndShortages: {
    inventoryShortage: number;
    otherFreeSupply: number;
    total: number;
  };
  excessRepresentationExpense: {
    actualRepresentationExpense: number;
    annualSalaryFund: number;
    annualRevenue: number;
    allowedLimit: number;
    excessAmount: number;
  };
  loanAndCapitalLedger: {
    loansGranted: {
      openingBalance: number;
      increase: number;
      increaseFromRevaluation: number;
      decrease: number;
      decreaseFromRevaluation: number;
      closingBalance: number;
    };
    loansReceived: {
      openingBalance: number;
      increase: number;
      increaseFromRevaluation: number;
      decrease: number;
      decreaseFromRevaluation: number;
      closingBalance: number;
    };
    companyCapital: {
      openingBalance: number;
      increase: number;
      decrease: number;
      closingBalance: number;
    };
    capitalInOtherCompany: {
      openingBalance: number;
      increase: number;
      decrease: number;
      closingBalance: number;
    };
  };
  oldSystemTaxCredit: any | null;
  oldSystemTaxCreditCorrections: any[];
  auditBasedTaxReduction: any | null;
  gamblingTaxComputation: any | null;
  taxComputation: {
    totalTaxableBase: number;
    exemptDistributions: number;
    netTaxableAmount: number;
    taxRate: number;
    grossTaxLiability: number;
    creditFromOldSystem: number;
    creditFromForeignTax: number;
    creditFromArticle309: number;
    totalCredits: number;
    taxAfterCredits: number;
    recoveredFromSecurityOrClaimSale: number;
    recoveredFromLoanOrAdvanceReturn: number;
    recoveredFromDepositGuaranteeRelease: number;
    recoveredFromAuditCorrection: number;
    totalTaxReduction: number;
    taxDue: number;
    taxRefund: number;
  };
}

@Injectable({ providedIn: 'root' })
export class DeclarationService {
  private readonly apiUrl = environment.apiUrl;
  readonly defaultCompanyId = 1;
  readonly defaultDeclarationId = 2;

  constructor(private http: HttpClient) {}

  createDeclaration(payload: CreateDeclarationRequest, companyId: number = this.defaultCompanyId): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/api/companies/${companyId}/declarations`,
      payload
    );
  }

  prefillFromBank(
    declarationId: number = this.defaultDeclarationId,
    companyId: number = this.defaultCompanyId
  ): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/api/companies/${companyId}/declarations/${declarationId}/prefill-from-bank`,
      {}
    );
  }

  calculateDeclaration(
    declarationId: number = this.defaultDeclarationId,
    companyId: number = this.defaultCompanyId
  ): Observable<DeclarationCalculation> {
    return this.http.post<DeclarationCalculation>(
      `${this.apiUrl}/api/companies/${companyId}/declarations/${declarationId}/calculate`,
      {}
    );
  }

  payDeclaration(
    declarationId: number = this.defaultDeclarationId,
    companyId: number = this.defaultCompanyId
  ): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/api/companies/${companyId}/declarations/${declarationId}/pay`,
      {}
    );
  }
}
