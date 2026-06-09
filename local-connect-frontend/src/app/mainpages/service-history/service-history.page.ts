import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceClient, ApiBooking } from '../../services/api.service';

interface ServiceHistoryItem {
  id: string;
  serviceName: string;
  status: 'Completed' | 'Cancelled' | 'Pending' | 'Confirmed';
  dateTime: string;
  bookingId: string;
  rating?: number;
}

@Component({
  selector: 'app-service-history',
  templateUrl: './service-history.page.html',
  styleUrls: ['./service-history.page.scss'],
  standalone: false
})
export class ServiceHistoryPage implements OnInit {
  activeFilter: string = 'All';
  serviceHistory: ServiceHistoryItem[] = [];
  filteredHistory: ServiceHistoryItem[] = [];
  loading = false;
  errorMsg = '';

  constructor(private router: Router, private api: ApiServiceClient) {}

  ngOnInit() { this.load(); }

  private load() {
    this.loading = true;
    this.errorMsg = '';
    this.api.getMyBookings().subscribe({
      next: (res) => {
        const data: ApiBooking[] = res?.data || [];
        this.serviceHistory = data.map(b => ({
          id: b._id,
          serviceName: b.service,
          status: this.titleCase(b.status) as ServiceHistoryItem['status'],
          dateTime: `${b.date} ${b.time || ''}`.trim(),
          bookingId: `#${b._id.slice(-6).toUpperCase()}`,
        }));
        this.filterHistory(this.activeFilter);
        this.loading = false;
      },
      error: (err) => {
        this.serviceHistory = [];
        this.filteredHistory = [];
        this.loading = false;
        this.errorMsg = err?.status === 401
          ? 'Please log in to view your service history.'
          : (err?.error?.message || 'Could not load history.');
      }
    });
  }

  filterHistory(filter: string) {
    this.activeFilter = filter;
    if (filter === 'All') {
      this.filteredHistory = [...this.serviceHistory];
    } else {
      this.filteredHistory = this.serviceHistory.filter(item => item.status === filter);
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'Completed': return 'blue';
      case 'Cancelled': return 'red';
      case 'Pending':   return 'gold';
      case 'Confirmed': return 'green';
      default:          return 'gray';
    }
  }

  getRatingStars(rating: number): string[] {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    const stars: string[] = [];
    for (let i = 0; i < fullStars; i++) stars.push('star');
    if (halfStar) stars.push('star-half');
    for (let i = 0; i < emptyStars; i++) stars.push('star-outline');
    return stars;
  }

  viewServiceDetails(service: ServiceHistoryItem) {
    this.router.navigate(['/service-details', service.id]);
  }

  closeHistory() { this.router.navigate(['/tabs/tab1']); }
  openSearch() {}

  private titleCase(s: string): string { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }
}
