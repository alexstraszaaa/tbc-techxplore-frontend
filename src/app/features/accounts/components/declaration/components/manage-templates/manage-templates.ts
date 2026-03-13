import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { Template, TemplateStat } from './models/templates.models';

@Component({
  selector: 'app-manage-templates',
  imports: [CommonModule, ButtonModule, CardModule],
  templateUrl: './manage-templates.html',
  styleUrl: './manage-templates.scss',
})
export class ManageTemplates {
  constructor(private router: Router) {}
  stats: TemplateStat[] = [
    { label: 'Total Templates', value: 3, icon: 'pi pi-file', color: '#3b82f6' },
    { label: 'Active Templates', value: 2, icon: 'pi pi-check-circle', color: '#10b981' },
    { label: 'Paused Templates', value: 1, icon: 'pi pi-pause', color: '#f59e0b' },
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

  public onBackToDashboard(): void {
    this.router.navigate(['/accounts/declaration']);
  }

  public onNewTemplate(): void {
    console.log('Create new template');
  }

  public onUseTemplate(template: Template): void {
    console.log('Use template:', template);
  }

  public onPauseTemplate(template: Template): void {
    console.log('Pause template:', template);
    template.active = false;
  }

  public onActivateTemplate(template: Template): void {
    console.log('Activate template:', template);
    template.active = true;
  }

  public onEditTemplate(template: Template): void {
    console.log('Edit template:', template);
  }

  public onDeleteTemplate(template: Template): void {
    console.log('Delete template:', template);
  }
}
