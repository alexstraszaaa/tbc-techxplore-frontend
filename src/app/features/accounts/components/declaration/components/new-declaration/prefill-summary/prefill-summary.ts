import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-prefill-summary',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputNumberModule, ButtonModule],
  templateUrl: './prefill-summary.html',
  styleUrl: './prefill-summary.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrefillSummaryComponent {
  @Input() prefillData: any = null;
  @Input() isPrefilling = false;
  @Input() prefillError = '';
  @Input() form!: FormGroup;

  @Output() back = new EventEmitter<void>();
  @Output() retry = new EventEmitter<void>();
  @Output() continue = new EventEmitter<void>();

  onBack(): void {
    this.back.emit();
  }

  onRetry(): void {
    this.retry.emit();
  }

  onContinue(): void {
    this.continue.emit();
  }
}
