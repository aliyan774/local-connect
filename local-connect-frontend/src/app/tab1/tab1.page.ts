import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ApiServiceClient, ApiCategory } from '../services/api.service';
import { BadgeService } from '../services/badge.service';

@Component({
  selector: 'app-tab1',
  templateUrl: './tab1.page.html',
  styleUrls: ['./tab1.page.scss'],
  standalone: false
})
export class Tab1Page implements OnInit {
  userName: string = '';
  greeting: string = '';
  categories: ApiCategory[] = [];

  constructor(
    private router: Router,
    private auth: AuthService,
    private api: ApiServiceClient,
    public badges: BadgeService,
  ) {}

  ngOnInit() {
    this.userName = (this.auth.currentUser?.fullName || 'Guest').split(' ')[0];
    this.greeting = this.computeGreeting();
    this.api.getCategories().subscribe({
      next: (data) => { this.categories = (data || []).slice(0, 6); },
      error: () => { this.categories = []; }
    });
    this.badges.start();
  }

  private computeGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning..';
    if (hour < 17) return 'Good Afternoon..';
    return 'Good Evening..';
  }

  bookService()      { this.router.navigate(['/bookservice']); }
  viewHistory()      { this.router.navigate(['/service-history']); }
  bookingDetails()   { this.router.navigate(['/my-requests']); }
  contactSupport()   { this.router.navigate(['/contact-support']); }
  bookNow()          { this.router.navigate(['/bookservice']); }
  goToNoti()         { this.router.navigate(['/notification']); }
  goTOChat()         { this.router.navigate(['/live-chat']); }
  viewAll()          { this.router.navigate(['/tabs/tab2']); }

  openCategory(c: ApiCategory) {
    this.router.navigate(['/tabs/servicepage'], { queryParams: { category: c.name } });
  }
}
