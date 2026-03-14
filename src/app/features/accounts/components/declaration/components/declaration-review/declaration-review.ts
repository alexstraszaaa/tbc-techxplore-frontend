import { ChangeDetectionStrategy, Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';

export interface DeclarationFormData {
  businessName: string;
  taxId: string;
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  vatCollected: number;
  vatPaid: number;
  declarationType: string;
}

@Component({
  selector: 'app-declaration-review',
  imports: [CommonModule, ButtonModule],
  templateUrl: './declaration-review.html',
  styleUrl: './declaration-review.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeclarationReview {
  @Input() declarationData!: DeclarationFormData;
  @Output() back = new EventEmitter<void>();
  @Output() submit = new EventEmitter<void>();
  @Output() saveAsDraft = new EventEmitter<void>();

  saveAsTemplate = false;

  get declarationPeriod(): string {
    const now = new Date();
    const type = this.declarationData?.declarationType;
    if (type === 'quarterly') {
      const quarter = Math.ceil((now.getMonth() + 1) / 3);
      return `Q${quarter} ${now.getFullYear()}`;
    }
    if (type === 'annual') {
      return `${now.getFullYear()}`;
    }
    return now.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  }

  get totalPayable(): number {
    const vatNet = (this.declarationData?.vatCollected ?? 0) - (this.declarationData?.vatPaid ?? 0);
    const incomeTax = (this.declarationData?.netProfit ?? 0) * 0.15;
    return vatNet + incomeTax;
  }
}
