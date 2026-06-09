import { Component, OnInit } from '@angular/core';
import { AdminApiService } from '../../services/admin-api.service';
import { forkJoin } from 'rxjs';

interface Stat { label: string; value: number; icon: string; color: string; }

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  standalone: false,
})
export class AdminDashboardComponent implements OnInit {
  stats: Stat[] = [];
  loading = true;
  recentBookings: any[] = [];

  constructor(private api: AdminApiService) {}

  ngOnInit() {
    forkJoin({
      users:      this.api.listUsers(),
      categories: this.api.listCategories(),
      services:   this.api.listServices(),
      bookings:   this.api.listBookings(),
    }).subscribe({
      next: ({ users, categories, services, bookings }) => {
        this.stats = [
          { label: 'Users',      value: users.length,      icon: '👥', color: '#d8f0d0' },
          { label: 'Categories', value: categories.length, icon: '🗂️', color: '#cfe8ff' },
          { label: 'Services',   value: services.length,   icon: '🛠️', color: '#ffe0b3' },
          { label: 'Bookings',   value: bookings.length,   icon: '📅', color: '#ffd6d6' },
        ];
        this.recentBookings = (bookings || []).slice(0, 5);
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }
}
