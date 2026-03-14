import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';

import { ButtonModule } from 'primeng/button';
import { TabsModule } from 'primeng/tabs';

@Component({
  selector: 'app-accounts',
  imports: [ButtonModule, TabsModule, RouterOutlet, RouterLink],
  templateUrl: './accounts.html',
  styleUrl: './accounts.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Accounts {
  private router = inject(Router);

  public availableBalance = signal('303');

  private currentUrl = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  public activeTab = computed(() => {
    const url = this.currentUrl();
    if (url.includes('/declaration') || url.includes('/manage-templates') || url.includes('/new-declaration')) return 'declaration';
    if (url.includes('/entrepreneur-status')) return 'entrepreneur-status';
    if (url.includes('/statements')) return 'statements';
    return 'transactions';
  });
}
