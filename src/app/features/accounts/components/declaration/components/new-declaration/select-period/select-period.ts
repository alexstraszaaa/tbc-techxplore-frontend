import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-select-period',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SelectModule, ButtonModule],
  templateUrl: './select-period.html',
  styleUrl: './select-period.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectPeriodComponent {
  @Input({ required: true }) form!: FormGroup;
  @Input() monthOptions: { label: string; value: number }[] = [];
  @Input() yearOptions: { label: string; value: number }[] = [];
  @Input() isCreating = false;
  @Input() creationError = '';

  @Output() back = new EventEmitter<void>();
  @Output() continue = new EventEmitter<void>();

  onBack(): void {
    this.back.emit();
  }

  onContinue(): void {
    this.continue.emit();
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.form.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
