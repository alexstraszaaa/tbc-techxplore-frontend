import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { AvatarModule } from 'primeng/avatar';

interface NavItem {
  label: string;
  routerLink?: string;
  active?: boolean;
}

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, ButtonModule, MenuModule, AvatarModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  navItems = signal<NavItem[]>([
    { label: 'Home', routerLink: '/' },
    { label: 'My products', routerLink: '/products' },
    { label: 'Transfers', routerLink: '/transfers' },
    { label: 'Transactions', routerLink: '/transactions' },
    { label: 'My money', routerLink: '/money' },
    { label: 'Activate Products', routerLink: '/activate-products' },
  ]);

  userMenuItems = signal([
    { label: 'Profile', icon: 'pi pi-user' },
    { label: 'Settings', icon: 'pi pi-cog' },
    { label: 'Logout', icon: 'pi pi-sign-out' },
  ]);

  userName = signal('GURMAIL SINGH MAKHSUDOV');
  userInitials = signal('GM');
  showUserMenu = signal(false);

  toggleUserMenu() {
    this.showUserMenu.update((value) => !value);
  }
}
