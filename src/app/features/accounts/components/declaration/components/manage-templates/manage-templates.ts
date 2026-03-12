import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

interface Template {
  id: number;
  name: string;
  recurring: boolean;
  active: boolean;
  totalDeclarations?: number;
}

interface TemplateStat {
  label: string;
  value: number;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-manage-templates',
  imports: [CommonModule, ButtonModule, CardModule],
  templateUrl: './manage-templates.html',
  styleUrl: './manage-templates.scss',
})
export class ManageTemplates {
  stats: TemplateStat[] = [
    { label: 'Total Templates', value: 3, icon: 'pi pi-file', color: '#3b82f6' },
    { label: 'Active Templates', value: 2, icon: 'pi pi-check-circle', color: '#10b981' },
    { label: 'Recurring', value: 2, icon: 'pi pi-refresh', color: '#f59e0b' },
  ];

  templates: Template[] = [
    {
      id: 1,
      name: 'Monthly Tax Declaration',
      recurring: true,
      active: true,
      totalDeclarations: 12,
    },
    {
      id: 2,
      name: 'Quarterly Report',
      recurring: true,
      active: true,
      totalDeclarations: 8,
    },
    {
      id: 3,
      name: 'Annual Summary',
      recurring: false,
      active: false,
      totalDeclarations: 3,
    },
  ];

  onBackToDashboard(): void {
    console.log('Navigate to dashboard');
  }

  onNewTemplate(): void {
    console.log('Create new template');
  }

  onUseTemplate(template: Template): void {
    console.log('Use template:', template);
  }

  onPauseTemplate(template: Template): void {
    console.log('Pause template:', template);
    template.active = false;
  }

  onActivateTemplate(template: Template): void {
    console.log('Activate template:', template);
    template.active = true;
  }

  onEditTemplate(template: Template): void {
    console.log('Edit template:', template);
  }

  onDeleteTemplate(template: Template): void {
    console.log('Delete template:', template);
  }
}
