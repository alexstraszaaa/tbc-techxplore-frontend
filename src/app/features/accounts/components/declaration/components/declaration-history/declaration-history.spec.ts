import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';

import { DeclarationHistory } from './declaration-history';

describe('DeclarationHistory', () => {
  let component: DeclarationHistory;
  let fixture: ComponentFixture<DeclarationHistory>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeclarationHistory],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DeclarationHistory);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('unit tests', () => {
    it('should return all declarations when filters are empty', () => {
      component.searchQuery = '';
      component.selectedStatus = null;

      expect(component.filteredDeclarations.length).toBe(component.allDeclarations.length);
    });

    it('should filter declarations by search query', () => {
      component.searchQuery = 'dec-006';
      component.selectedStatus = null;

      expect(component.filteredDeclarations.length).toBe(1);
      expect(component.filteredDeclarations[0].id).toBe('DEC-006');
    });

    it('should filter declarations by selected status', () => {
      component.searchQuery = '';
      component.selectedStatus = 'rejected';

      expect(component.filteredDeclarations.length).toBe(1);
      expect(component.filteredDeclarations[0].status).toBe('rejected');
    });

    it('should set selectedStatus when selecting a card', () => {
      component.selectCard('submitted');

      expect(component.selectedStatus).toBe('submitted');
    });

    it('should map status to severity and type to label', () => {
      expect(component.getStatusSeverity('submitted')).toBe('success');
      expect(component.getStatusSeverity('pending')).toBe('warn');
      expect(component.getStatusSeverity('draft')).toBe('secondary');
      expect(component.getStatusSeverity('rejected')).toBe('danger');
      expect(component.getStatusSeverity('unknown')).toBe('secondary');

      expect(component.getTypeLabel('monthly')).toBe('Monthly');
      expect(component.getTypeLabel('quarterly')).toBe('Quarterly');
      expect(component.getTypeLabel('annual')).toBe('Annual');
      expect(component.getTypeLabel('custom')).toBe('custom');
    });

    it('should format amount and date', () => {
      expect(component.formatAmount(1234.5)).toBe('1,234.50');
      expect(component.getFormattedDate(null)).toBe('—');
      expect(component.getFormattedDate(new Date('2026-01-15'))).toContain('2026');
    });

    it('should open dialog in view mode', () => {
      const target = component.allDeclarations[0];

      component.viewDeclaration(target);

      expect(component.selectedDeclaration).toBe(target);
      expect(component.isPrintMode).toBe(false);
      expect(component.showDialog).toBe(true);
    });

    it('should trigger print and close print dialog in download flow', () => {
      vi.useFakeTimers();
      const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});
      const target = component.allDeclarations[0];

      component.downloadDeclaration(target);
      expect(component.selectedDeclaration).toBe(target);
      expect(component.isPrintMode).toBe(true);
      expect(component.showDialog).toBe(true);

      vi.advanceTimersByTime(100);
      expect(printSpy).toHaveBeenCalledTimes(1);

      vi.advanceTimersByTime(500);
      expect(component.showDialog).toBe(false);
      expect(component.isPrintMode).toBe(false);
    });

    it('should call window.print from printDeclaration', () => {
      const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});

      component.printDeclaration();

      expect(printSpy).toHaveBeenCalledTimes(1);
    });

    it('should navigate to new declaration page', () => {
      const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

      component.onNewDeclaration();

      expect(navigateSpy).toHaveBeenCalledWith(['/accounts/new-declaration']);
    });
  });

  describe('integration tests', () => {
    it('should render declaration rows', () => {
      const rows = fixture.debugElement.queryAll(By.css('.history-table tbody tr'));
      expect(rows.length).toBeGreaterThan(0);
    });

    it('should open declaration dialog when view button is clicked', () => {
      const viewButton = fixture.debugElement.query(By.css('button[title="View PDF"]'));
      expect(viewButton).toBeTruthy();

      viewButton.nativeElement.click();
      fixture.detectChanges();

      expect(component.showDialog).toBe(true);
      expect(component.selectedDeclaration).toBeTruthy();
    });
  });
});
