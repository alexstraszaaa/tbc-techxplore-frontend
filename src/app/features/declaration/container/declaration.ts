import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import { CommonModule, DecimalPipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TabsModule } from 'primeng/tabs';

@Component({
  selector: 'app-declaration',
  imports: [CommonModule, TableModule, CardModule, ButtonModule, TabsModule, DecimalPipe],
  templateUrl: './declaration.html',
  styleUrl: './declaration.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Declaration {
  public availableBalance = signal('303,29');

  public transactions = signal([
    {
      date: '09 Dec 2025',
      category: 'internal transfer',
      details: 'კონვერტაცია (კურსი: 1 USD = 2.68)',
      account: 'GE30...7348',
      amount: 32.16,
      currency: 'GEL',
    },
    {
      date: '09 Dec 2025',
      category: 'internal transfer',
      details: 'კონვერტაცია (კურსი: 1 USD = 2.68)',
      account: 'GE30...7348',
      amount: -12.0,
      currency: 'USD',
    },
  ]);
}
