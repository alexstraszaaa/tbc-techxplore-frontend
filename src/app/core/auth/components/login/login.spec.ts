import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { LoginComponent } from './login';
import { AuthService } from '../../services/auth.service';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  const authServiceMock = {
    login: vi.fn(),
  };

  const routerMock = {
    navigate: vi.fn(),
  };

  beforeEach(async () => {
    authServiceMock.login.mockReset();
    authServiceMock.login.mockReturnValue(of({ token: 'fake-token' }));
    routerMock.navigate.mockReset();

    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        { provide: AuthService, useValue: authServiceMock },
        { provide: Router, useValue: routerMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not submit when form is invalid', () => {
    component.loginForm.patchValue({ email: '', password: '' });

    component.onSubmit();

    expect(authServiceMock.login).not.toHaveBeenCalled();
  });

  it('should login and navigate on successful submit', () => {
    component.loginForm.patchValue({ email: 'owner@mail.com', password: 'Owner123!' });

    component.onSubmit();

    expect(authServiceMock.login).toHaveBeenCalledWith({
      email: 'owner@mail.com',
      password: 'Owner123!',
    });
    expect(routerMock.navigate).toHaveBeenCalledWith(['/accounts']);
  });

  it('should set error message on login failure', () => {
    authServiceMock.login.mockReturnValue(
      throwError(() => ({ error: { message: 'Invalid credentials' } })),
    );

    component.onSubmit();

    expect(component.isLoading()).toBe(false);
    expect(component.errorMessage()).toBe('Invalid credentials');
    expect(routerMock.navigate).not.toHaveBeenCalled();
  });

  it('should expose form control getters and button disabled state', () => {
    expect(component.email).toBeTruthy();
    expect(component.password).toBeTruthy();
    expect(component.isButtonDisabled).toBe(false);

    component.loginForm.patchValue({ email: '' });
    expect(component.isButtonDisabled).toBe(true);
  });
});
