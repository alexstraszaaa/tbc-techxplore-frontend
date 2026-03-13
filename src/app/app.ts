import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet, Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './shared/components/header/header';
import { LoaderComponent } from './shared/components/loader/loader';
import { AuthService } from './core/auth/services/auth.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, HeaderComponent, LoaderComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  protected readonly title = signal('team14-frontend');
  showHeader = signal(true);
  isLoading = signal(false);

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.updateHeaderVisibility(event.url);
        if (event.url.includes('/accounts')) {
          this.isLoading.set(true);
        }
      }
      if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        this.isLoading.set(false);
      }
    });
  }

  private updateHeaderVisibility(url: string): void {
    this.showHeader.set(!url.includes('/login'));
  }

  get isAuthLoading() {
    return this.authService.isLoading();
  }
}

