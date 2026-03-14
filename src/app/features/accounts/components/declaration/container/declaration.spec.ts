import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Declaration } from './declaration';

describe('Declaration', () => {
  let component: Declaration;
  let fixture: ComponentFixture<Declaration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Declaration],
      providers: [provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Declaration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
