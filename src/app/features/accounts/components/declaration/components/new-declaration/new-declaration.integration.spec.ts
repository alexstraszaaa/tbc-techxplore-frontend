import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';

import { NewDeclaration } from './new-declaration';
import { DeclarationService } from '../../services/declaration.service';
import { SelectPeriodComponent } from './select-period/select-period';
import { PrefillSummaryComponent } from './prefill-summary/prefill-summary';
import { DeclarationDetailsComponent } from './declaration-details/declaration-details';
import { SuccessPage } from '../success-page/success-page';

describe('NewDeclaration Integration', () => {
  let component: NewDeclaration;
  let fixture: ComponentFixture<NewDeclaration>;

  const routerMock = {
    navigate: vi.fn(),
  };

  const declarationServiceMock = {
    defaultCompanyId: 1,
    defaultDeclarationId: 2,
    createDeclaration: vi.fn(),
    prefillFromBank: vi.fn(),
  };

  beforeEach(async () => {
    declarationServiceMock.createDeclaration.mockReset();
    declarationServiceMock.prefillFromBank.mockReset();
    declarationServiceMock.createDeclaration.mockReturnValue(of({ id: 2 }));
    declarationServiceMock.prefillFromBank.mockReturnValue(of({ taxComputation: { taxDue: 100 } }));
    routerMock.navigate.mockReset();
    vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);

    await TestBed.configureTestingModule({
      imports: [NewDeclaration],
      providers: [
        { provide: Router, useValue: routerMock },
        { provide: DeclarationService, useValue: declarationServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(NewDeclaration);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should transition from period step to prefill step via select-period continue output', () => {
    component.declarationForm.patchValue({ month: 5, year: 2026 });
    fixture.detectChanges();

    const selectPeriodDebug = fixture.debugElement.query(By.directive(SelectPeriodComponent));
    expect(selectPeriodDebug).toBeTruthy();

    selectPeriodDebug.componentInstance.continue.emit();
    fixture.detectChanges();

    expect(declarationServiceMock.createDeclaration).toHaveBeenCalledWith({ month: 5, year: 2026 }, 1);
    expect(declarationServiceMock.prefillFromBank).toHaveBeenCalledWith(2);
    expect(component.activeStep).toBe(2);
  });

  it('should transition from prefill step to details step via prefill-summary continue output', () => {
    component.activeStep = 2;
    component.prefillData = { taxComputation: { taxDue: 100 } };
    fixture.detectChanges();

    const prefillSummaryDebug = fixture.debugElement.query(By.directive(PrefillSummaryComponent));
    expect(prefillSummaryDebug).toBeTruthy();

    prefillSummaryDebug.componentInstance.continue.emit();
    fixture.detectChanges();

    expect(component.activeStep).toBe(3);
    const detailsDebug = fixture.debugElement.query(By.directive(DeclarationDetailsComponent));
    expect(detailsDebug).toBeTruthy();
  });

  it('should transition from details step back to prefill step via declaration-details back output', () => {
    component.activeStep = 3;
    fixture.detectChanges();

    const detailsDebug = fixture.debugElement.query(By.directive(DeclarationDetailsComponent));
    expect(detailsDebug).toBeTruthy();

    detailsDebug.componentInstance.back.emit();
    fixture.detectChanges();

    expect(component.activeStep).toBe(2);
  });

  it('should navigate to declaration page when success-page finish is emitted', () => {
    component.activeStep = 4;
    fixture.detectChanges();

    const successDebug = fixture.debugElement.query(By.directive(SuccessPage));
    expect(successDebug).toBeTruthy();

    successDebug.componentInstance.finish.emit();

    expect(routerMock.navigate).toHaveBeenCalledWith(['/accounts/declaration']);
  });
});
