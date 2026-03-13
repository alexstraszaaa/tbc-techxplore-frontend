import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-declaration',
  imports: [CommonModule, RouterLink, ButtonModule, CardModule, RouterOutlet],
  templateUrl: './declaration.html',
  styleUrl: './declaration.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Declaration {
  public stats = signal({
    activeTemplates: 3,
    totalDeclarations: 12,
    pendingPayment: 2,
  });
}
