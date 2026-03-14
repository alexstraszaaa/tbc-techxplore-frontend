import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DeclarationService, DeclarationCalculation } from '../../services/declaration.service';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { Subject, takeUntil } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { LoaderComponent } from '../../../../../../shared/components/loader/loader';

@Component({
  selector: 'app-pay-tax',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    CardModule,
    TagModule,
    LoaderComponent,
  ],
  templateUrl: './pay-tax.html',
  styleUrl: './pay-tax.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PayTax implements OnInit, OnDestroy {
  calculation: DeclarationCalculation | null = null;
  isLoading = false;
  isPaying = false;
  errorMessage = '';
  showSuccess = false;
  successTitle = '';
  successMessage = '';

  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private declarationService: DeclarationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const declarationIdParam = this.route.snapshot.paramMap.get('declarationId');
    const declarationId = declarationIdParam ? Number(declarationIdParam) : undefined;

    this.loadCalculation(declarationId);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadCalculation(declarationId?: number): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.declarationService
      .calculateDeclaration(declarationId)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (calculation) => {
          this.calculation = calculation;
        },
        error: (error) => {
          console.error('Unable to load declaration calculation', error);
          this.errorMessage = 'Unable to load tax overview. Please try again later.';
        },
      });
  }

  formatAmount(value: number | null | undefined): string {
    if (value === null || value === undefined) {
      return '—';
    }
    return value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  formatRate(rate: number | null | undefined): string {
    if (rate === null || rate === undefined) {
      return '—';
    }
    return `${(rate * 100).toFixed(0)}%`;
  }

  getStatusLabel(status?: number): string {
    const map: Record<number, string> = {
      0: 'Pending',
      1: 'Submitted',
      2: 'Approved',
      3: 'Rejected',
    };
    return status !== undefined && status !== null ? map[status] ?? `Status ${status}` : '—';
  }

  getStatusSeverity(status?: number): 'success' | 'warn' | 'danger' | 'secondary' {
    const map: Record<number, 'success' | 'warn' | 'danger' | 'secondary'> = {
      0: 'warn',
      1: 'success',
      2: 'success',
      3: 'danger',
    };
    return status !== undefined && status !== null ? map[status] ?? 'secondary' : 'secondary';
  }

  goBack(): void {
    this.router.navigate(['/accounts/declaration']);
  }

  onPayTax(): void {
    if (this.isPaying) {
      return;
    }

    if (!this.calculation) {
      return;
    }

    this.isPaying = true;
    this.errorMessage = '';

    this.declarationService
      .payDeclaration(this.calculation.id)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isPaying = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: () => {
          this.showSuccessState(
            'Payment Successful',
            'Your tax has been paid successfully.'
          );
        },
        error: (error) => {
          console.error('Payment failed', error);
          this.errorMessage = 'Payment failed. Please try again.';
        },
      });
  }

  onAddScheduledPayment(): void {
    if (this.isPaying || !this.calculation) {
      return;
    }

    this.isPaying = true;
    this.errorMessage = '';

    this.declarationService
      .payDeclaration(this.calculation.id)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isPaying = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: () => {
          this.showSuccessState(
            'Payment Scheduled Successfully',
            'Your tax has been paid and added to automatic payments successfully.'
          );
        },
        error: (error) => {
          console.error('Scheduled payment failed', error);
          this.errorMessage = 'Could not add automatic payment. Please try again.';
        },
      });
  }

  onSuccessFinish(): void {
    this.router.navigate(['/accounts/declaration']);
  }

  private showSuccessState(title: string, message: string): void {
    this.successTitle = title;
    this.successMessage = message;
    this.showSuccess = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.cdr.markForCheck();
  }
}
