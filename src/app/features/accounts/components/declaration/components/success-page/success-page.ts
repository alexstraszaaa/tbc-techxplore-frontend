import { Component, Output, EventEmitter } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-success-page',
  imports: [ButtonModule],
  templateUrl: './success-page.html',
  styleUrl: './success-page.scss',
})
export class SuccessPage {
  @Output() finish = new EventEmitter<void>();
}
