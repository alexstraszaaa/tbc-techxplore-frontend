import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { DialogModule } from 'primeng/dialog';

export interface DeclarationRecord {
  id: string;
  period: string;
  type: 'monthly' | 'quarterly' | 'annual';
  totalRevenue: number;
  netProfit: number;
  vatPayable: number;
  status: 'submitted' | 'draft' | 'pending' | 'rejected';
  submittedAt: Date | null;
}

@Component({
  selector: 'app-declaration-history',
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    TableModule,
    TagModule,
    InputTextModule,
    SelectModule,
    IconFieldModule,
    InputIconModule,
    DialogModule,
  ],
  templateUrl: './declaration-history.html',
  styleUrl: './declaration-history.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeclarationHistory {
  searchQuery = '';
  selectedStatus: string | null = null;
  showDialog = false;
  selectedDeclaration: DeclarationRecord | null = null;
  isPrintMode = false;

  statusOptions = [
    { label: 'All Statuses', value: null },
    { label: 'Submitted',    value: 'submitted' },
    { label: 'Rejected',     value: 'rejected' },
  ];

  allDeclarations: DeclarationRecord[] = [
    { id: 'DEC-001', period: 'July 2026',   type: 'monthly',   totalRevenue: 45200,  netProfit: 12189, vatPayable: 1846.80, status: 'submitted', submittedAt: new Date('2026-08-05') },
    { id: 'DEC-002', period: 'June 2026',   type: 'monthly',   totalRevenue: 38750,  netProfit: 9430,  vatPayable: 1414.50, status: 'submitted', submittedAt: new Date('2026-07-04') },
    { id: 'DEC-004', period: 'May 2026',    type: 'monthly',   totalRevenue: 37100,  netProfit: 8950,  vatPayable: 1342.50, status: 'submitted', submittedAt: new Date('2026-06-03') },
    { id: 'DEC-005', period: 'April 2026',  type: 'monthly',   totalRevenue: 42300,  netProfit: 11600, vatPayable: 1740.00, status: 'rejected',  submittedAt: new Date('2026-05-06') },
    { id: 'DEC-006', period: 'Q1 2026',     type: 'quarterly', totalRevenue: 115000, netProfit: 28400, vatPayable: 4260.00, status: 'submitted', submittedAt: new Date('2026-04-14') },
    { id: 'DEC-007', period: 'March 2026',  type: 'monthly',   totalRevenue: 39800,  netProfit: 9850,  vatPayable: 1477.50, status: 'submitted', submittedAt: new Date('2026-04-02') },
  ];

  get statCards() {
    const count = (s: string) => this.allDeclarations.filter(d => d.status === s).length;
    return [
      { label: 'All',       value: null,        count: this.allDeclarations.length, colorClass: 'color-all' },
      { label: 'Submitted', value: 'submitted',  count: count('submitted'),          colorClass: 'color-submitted' },
      { label: 'Rejected',  value: 'rejected',   count: count('rejected'),           colorClass: 'color-rejected' },
    ];
  }

  get filteredDeclarations(): DeclarationRecord[] {
    return this.allDeclarations.filter(d => {
      const matchesSearch = !this.searchQuery ||
        d.period.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        d.id.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesStatus = !this.selectedStatus || d.status === this.selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }

  constructor(private router: Router) {}

  selectCard(value: string | null): void {
    this.selectedStatus = value;
  }

  getStatusSeverity(status: string): 'success' | 'warn' | 'secondary' | 'danger' {
    const map: Record<string, 'success' | 'warn' | 'secondary' | 'danger'> = {
      submitted: 'success',
      pending:   'warn',
      draft:     'secondary',
      rejected:  'danger',
    };
    return map[status] ?? 'secondary';
  }

  getTypeLabel(type: string): string {
    return { monthly: 'Monthly', quarterly: 'Quarterly', annual: 'Annual' }[type] ?? type;
  }

  onNewDeclaration(): void {
    this.router.navigate(['/accounts/new-declaration']);
  }

  viewDeclaration(dec: DeclarationRecord): void {
    this.selectedDeclaration = dec;
    this.isPrintMode = false;
    this.showDialog = true;
  }

  downloadDeclaration(dec: DeclarationRecord): void {
    this.selectedDeclaration = dec;
    this.isPrintMode = true;
    this.showDialog = true;
    // Trigger print immediately, then close dialog
    setTimeout(() => {
      if (window) {
        window.print();
      }
      // Close dialog after print dialog appears
      setTimeout(() => {
        this.showDialog = false;
        this.isPrintMode = false;
      }, 500);
    }, 100);
  }

  printDeclaration(): void {
    if (window) {
      window.print();
    }
  }

  getFormattedDate(date: Date | null): string {
    return date ? date.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }) : '—';
  }

  formatAmount(n: number): string {
    return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  get currentDate(): Date {
    return new Date();
  }
}
