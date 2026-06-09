import { Component, HostListener, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../services/auth.service';

interface NavItem { label: string; route: string; icon: string; }

@Component({
  selector: 'app-admin-layout',
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.scss'],
  standalone: false,
})
export class AdminLayoutComponent implements OnInit {
  sidebarOpen = true;
  isMobile = false;

  nav: NavItem[] = [
    { label: 'Dashboard',  route: '/admin/dashboard',  icon: '🏠' },
    { label: 'Users',      route: '/admin/users',      icon: '👥' },
    { label: 'Categories', route: '/admin/categories', icon: '🗂️' },
    { label: 'Services',   route: '/admin/services',   icon: '🛠️' },
    { label: 'Bookings',   route: '/admin/bookings',   icon: '📅' },
    { label: 'Chats',      route: '/admin/chats',      icon: '💬' },
  ];

  constructor(public auth: AuthService, private router: Router) {}

  ngOnInit() {
    this.updateForViewport();
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => {
        if (this.isMobile) this.sidebarOpen = false;
      });
  }

  @HostListener('window:resize')
  onResize() { this.updateForViewport(); }

  private updateForViewport() {
    const wasMobile = this.isMobile;
    this.isMobile = window.innerWidth <= 768;
    if (this.isMobile && !wasMobile) this.sidebarOpen = false;
    if (!this.isMobile && wasMobile) this.sidebarOpen = true;
  }

  toggleSidebar() { this.sidebarOpen = !this.sidebarOpen; }
  closeSidebarOnMobile() { if (this.isMobile) this.sidebarOpen = false; }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
