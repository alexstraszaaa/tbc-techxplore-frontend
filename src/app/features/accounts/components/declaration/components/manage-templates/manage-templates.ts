import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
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
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManageTemplates {
  private deletingTemplateIds = new Set<number>();

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}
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
    this.router.navigate(['/accounts/new-declaration']);
  }

  public onUseTemplate(template: Template): void {
    console.log('Use template:', template);
  }

  public onPauseTemplate(template: Template): void {
    console.log('Pause template:', template);
    template.active = false;
    this.updateStats();
  }

  public onActivateTemplate(template: Template): void {
    console.log('Activate template:', template);
    template.active = true;
    this.updateStats();
  }

  public onEditTemplate(template: Template): void {
    console.log('Edit template:', template);
  }

  public onDeleteTemplate(template: Template): void {
    if (this.deletingTemplateIds.has(template.id)) {
      return;
    }

    console.log('Delete template (mock):', template);
    this.deletingTemplateIds.add(template.id);

    // Mock backend delay, then remove only from local state.
    setTimeout(() => {
      this.templates = this.templates.filter((item) => item.id !== template.id);
      this.deletingTemplateIds.delete(template.id);
      this.updateStats();
      this.cdr.markForCheck();
    }, 500);
  }

  public isDeletingTemplate(templateId: number): boolean {
    return this.deletingTemplateIds.has(templateId);
  }

  private updateStats(): void {
    const totalTemplates = this.templates.length;
    const activeTemplates = this.templates.filter((template) => template.active).length;
    const pausedTemplates = totalTemplates - activeTemplates;

    this.stats = this.stats.map((stat) => {
      if (stat.label === 'Total Templates') {
        return { ...stat, value: totalTemplates };
      }
      if (stat.label === 'Active Templates') {
        return { ...stat, value: activeTemplates };
      }
      if (stat.label === 'Paused Templates') {
        return { ...stat, value: pausedTemplates };
      }
      return stat;
    });
  }
}
