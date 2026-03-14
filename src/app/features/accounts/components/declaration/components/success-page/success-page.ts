import { ChangeDetectionStrategy, Component, Output, EventEmitter, Input } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-success-page',
  imports: [ButtonModule],
  templateUrl: './success-page.html',
  styleUrl: './success-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SuccessPage {
  @Input() title = 'Declaration Submitted!';
  @Input() message = 'Your declaration has been successfully submitted for processing.\nYou will receive a confirmation once it has been reviewed.';
  @Input() buttonLabel = 'Back to Declarations';

  @Output() finish = new EventEmitter<void>();
}
