import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { finalize } from 'rxjs/operators';
import { DeclarationCalculation, DeclarationService } from '../../services/declaration.service';

@Component({
  selector: 'app-pay-tax',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule, InputTextModule],
  templateUrl: './pay-tax.html',
  styleUrl: './pay-tax.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PayTax implements OnInit {
  declarationId = signal<number>(2);
  isLoading = signal(false);
  error = signal<string | null>(null);
  calculation = signal<DeclarationCalculation | null>(null);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private declarationService: DeclarationService
  ) {}

  ngOnInit(): void {
    const paramId = Number(this.route.snapshot.paramMap.get('declarationId'));
    if (paramId) {
      this.declarationId.set(paramId);
    }

    this.loadCalculation();
  }

  loadCalculation(): void {
    const id = this.declarationId();
    if (!id || Number.isNaN(id)) {
      this.error.set('Please enter a valid declaration id.');
      return;
    }

    this.error.set(null);
    this.calculation.set(null);
    this.isLoading.set(true);

    this.declarationService
      .calculateDeclaration(this.declarationService.defaultDeclarationId)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (value) => this.calculation.set(value),
        error: () => this.error.set('Unable to fetch tax calculation. Please try again.'),
      });
  }

  formatMoney(value: number | null | undefined): string {
    if (value === null || value === undefined) {
      return '-';
    }

    return `${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₾`;
  }

  goBack(): void {
    this.router.navigate(['/accounts/declaration']);
  }
}
