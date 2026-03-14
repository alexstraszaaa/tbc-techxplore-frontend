import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { DeclarationFormData, DeclarationReview } from './declaration-review';

describe('DeclarationReview', () => {
  let component: DeclarationReview;
  let fixture: ComponentFixture<DeclarationReview>;
  const mockDeclarationData: DeclarationFormData = {
    businessName: 'Acme LLC',
    taxId: '123456789',
    totalRevenue: 10000,
    totalExpenses: 4000,
    netProfit: 6000,
    vatCollected: 1800,
    vatPaid: 400,
    declarationType: 'monthly',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeclarationReview],
    }).compileComponents();

    fixture = TestBed.createComponent(DeclarationReview);
    component = fixture.componentInstance;
    component.declarationData = { ...mockDeclarationData };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('unit tests', () => {
    it('should calculate total payable', () => {
      // (VAT collected - VAT paid) + 15% income tax
      expect(component.totalPayable).toBe(2300);
    });

    it('should return quarterly period when declaration type is quarterly', () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date('2026-05-10T10:00:00Z'));
      component.declarationData = { ...mockDeclarationData, declarationType: 'quarterly' };

      expect(component.declarationPeriod).toBe('Q2 2026');
    });

    it('should return annual period when declaration type is annual', () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date('2026-05-10T10:00:00Z'));
      component.declarationData = { ...mockDeclarationData, declarationType: 'annual' };

      expect(component.declarationPeriod).toBe('2026');
    });

    it('should return month/year period for monthly declarations', () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date('2026-05-10T10:00:00Z'));
      component.declarationData = { ...mockDeclarationData, declarationType: 'monthly' };

      expect(component.declarationPeriod).toBe('May 2026');
    });
  });

  describe('integration tests', () => {
    it('should emit submit when submit button is clicked', () => {
      const submitSpy = vi.spyOn(component.submit, 'emit');
      const submitButton = fixture.debugElement.query(By.css('p-button'));

      expect(submitButton).toBeTruthy();
      submitButton.triggerEventHandler('onClick', new MouseEvent('click'));

      expect(submitSpy).toHaveBeenCalledTimes(1);
    });

    it('should emit back when back button is clicked', () => {
      const backSpy = vi.spyOn(component.back, 'emit');
      const backButton = fixture.debugElement.query(By.css('.btn-back-edit'));

      expect(backButton).toBeTruthy();
      backButton.nativeElement.click();

      expect(backSpy).toHaveBeenCalledTimes(1);
    });

    it('should toggle saveAsTemplate when checkbox changes', () => {
      const checkbox = fixture.debugElement.query(By.css('.template-checkbox'));

      expect(component.saveAsTemplate).toBe(false);
      checkbox.nativeElement.dispatchEvent(new Event('change'));
      fixture.detectChanges();
      expect(component.saveAsTemplate).toBe(true);

      checkbox.nativeElement.dispatchEvent(new Event('change'));
      fixture.detectChanges();
      expect(component.saveAsTemplate).toBe(false);
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });
});
