import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';

import { NewDeclaration } from './new-declaration';
import { DeclarationService } from '../../services/declaration.service';

describe('NewDeclaration', () => {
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
    declarationServiceMock.prefillFromBank.mockReturnValue(of({}));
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

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize year options range', () => {
    expect(component.yearOptions[0]).toEqual({ label: '2017', value: 2017 });
    expect(component.yearOptions[component.yearOptions.length - 1]).toEqual({ label: '2030', value: 2030 });
    expect(component.yearOptions.length).toBe(14);
  });

  it('should decrement active step on back when not on first step', () => {
    component.activeStep = 3;

    component.onBack();

    expect(component.activeStep).toBe(2);
    expect(routerMock.navigate).not.toHaveBeenCalled();
  });

  it('should navigate back to declarations from first step', () => {
    component.activeStep = 1;

    component.onBack();

    expect(routerMock.navigate).toHaveBeenCalledWith(['/accounts/declaration']);
  });

  it('should auto-calculate net profit from revenue and expenses', () => {
    component.declarationForm.patchValue({ totalRevenue: 1000, totalExpenses: 250 });

    expect(component.declarationForm.get('netProfit')?.value).toBe(750);
  });

  it('should not call createDeclaration when period fields are invalid', () => {
    component.declarationForm.patchValue({ month: null, year: null });

    component.onContinueToDetails();

    expect(declarationServiceMock.createDeclaration).not.toHaveBeenCalled();
    expect(component.declarationForm.get('month')?.touched).toBe(true);
    expect(component.declarationForm.get('year')?.touched).toBe(true);
  });

  it('should create declaration and move to prefill step when period is valid', () => {
    component.declarationForm.patchValue({ month: 5, year: 2026 });

    component.onContinueToDetails();

    expect(declarationServiceMock.createDeclaration).toHaveBeenCalledWith({ month: 5, year: 2026 }, 1);
    expect(declarationServiceMock.prefillFromBank).toHaveBeenCalledWith(2);
    expect(component.activeStep).toBe(2);
    expect(component.declarationId).toBe(2);
  });

  it('should go to success step when submit conditions are met', () => {
    component.declarationId = 2;
    component.declarationForm.patchValue({ month: 5, year: 2026 });

    component.onSubmit();

    expect(component.activeStep).toBe(4);
  });
});
