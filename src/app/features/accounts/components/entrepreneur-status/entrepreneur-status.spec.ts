import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { EntrepreneurStatus } from './entrepreneur-status';

describe('EntrepreneurStatus', () => {
  let component: EntrepreneurStatus;
  let fixture: ComponentFixture<EntrepreneurStatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntrepreneurStatus],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(EntrepreneurStatus);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
