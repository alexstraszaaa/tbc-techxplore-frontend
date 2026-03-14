import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';

import { ManageTemplates } from './manage-templates';

describe('ManageTemplates', () => {
  let component: ManageTemplates;
  let fixture: ComponentFixture<ManageTemplates>;
  const waitForMockDelete = () => new Promise((resolve) => setTimeout(resolve, 550));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageTemplates],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageTemplates);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('unit tests', () => {
    it('should pause and activate a template', () => {
      const template = component.templates[0];
      expect(template.active).toBe(true);

      component.onPauseTemplate(template);
      expect(template.active).toBe(false);

      component.onActivateTemplate(template);
      expect(template.active).toBe(true);
    });

    it('should delete template from local list after mocked delay', async () => {
      const template = component.templates[0];

      component.onDeleteTemplate(template);

      expect(component.isDeletingTemplate(template.id)).toBe(true);
      expect(component.templates.some((item) => item.id === template.id)).toBe(true);

      await waitForMockDelete();

      expect(component.isDeletingTemplate(template.id)).toBe(false);
      expect(component.templates.some((item) => item.id === template.id)).toBe(false);
    });

    it('should update stats after mocked delete', async () => {
      const getStatValue = (label: string) => component.stats.find((stat) => stat.label === label)?.value;
      const template = component.templates.find((item) => item.active);

      expect(template).toBeTruthy();
      expect(getStatValue('Total Templates')).toBe(3);
      expect(getStatValue('Active Templates')).toBe(2);
      expect(getStatValue('Paused Templates')).toBe(1);

      component.onDeleteTemplate(template!);
      await waitForMockDelete();

      expect(getStatValue('Total Templates')).toBe(2);
      expect(getStatValue('Active Templates')).toBe(1);
      expect(getStatValue('Paused Templates')).toBe(1);
    });
  });

  describe('integration tests', () => {
    it('should render initial templates list', () => {
      const cards = fixture.debugElement.queryAll(By.css('.template-card'));
      expect(cards.length).toBe(3);
    });

    it('should pause template when pause button is clicked', () => {
      const pauseButton = fixture.debugElement.query(By.css('button[label="Pause"]'));
      expect(pauseButton).toBeTruthy();

      pauseButton.nativeElement.click();
      fixture.detectChanges();

      expect(component.templates[0].active).toBe(false);
      const activateButtons = fixture.debugElement.queryAll(By.css('button[label="Activate"]'));
      expect(activateButtons.length).toBeGreaterThan(0);
    });

    it('should delete template card after delete button click and mocked timer', async () => {
      const initialCards = fixture.debugElement.queryAll(By.css('.template-card'));
      expect(initialCards.length).toBe(3);

      const templateToDelete = component.templates[0];
      component.onDeleteTemplate(templateToDelete);
      await waitForMockDelete();
      fixture.detectChanges();

      const cardsAfterDelete = fixture.debugElement.queryAll(By.css('.template-card'));
      expect(cardsAfterDelete.length).toBe(2);
    });
  });
});
