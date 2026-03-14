import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-entrepreneur-status',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule, TagModule],
  templateUrl: './entrepreneur-status.html',
  styleUrl: './entrepreneur-status.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EntrepreneurStatus {
  isActive = signal(true);
  statusMessage = signal('');
  updatedAt = signal<Date | null>(null);

  constructor(private router: Router) {}

  activateStatus(): void {
    if (this.isActive()) {
      return;
    }

    this.isActive.set(true);
    this.updatedAt.set(new Date());
    this.statusMessage.set('Entrepreneur status is now active.');
  }

  deactivateStatus(): void {
    if (!this.isActive()) {
      return;
    }

    this.isActive.set(false);
    this.updatedAt.set(new Date());
    this.statusMessage.set('Entrepreneur status is now inactive.');
  }

  goBack(): void {
    this.router.navigate(['/accounts/declaration']);
  }
}
