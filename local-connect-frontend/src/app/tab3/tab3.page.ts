import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceClient, ApiBooking } from '../services/api.service';

interface Request {
  id: string;
  serviceName: string;
  status: string;
  dateTime: string;
  bookingId: string;
}

@Component({
  selector: 'app-tab3',
  templateUrl: './tab3.page.html',
  styleUrls: ['./tab3.page.scss'],
  standalone: false
})
export class Tab3Page implements OnInit {
  activeFilter: string = 'All';
  requests: Request[] = [];
  filteredRequests: Request[] = [];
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
        this.requests = data.map(b => ({
          id: b._id,
          serviceName: b.service,
          status: this.titleCase(b.status),
          dateTime: `${b.date} ${b.time || ''}`.trim(),
          bookingId: `#${b._id.slice(-6).toUpperCase()}`,
        }));
        this.filterRequests(this.activeFilter);
        this.loading = false;
      },
      error: (err) => {
        this.requests = [];
        this.filteredRequests = [];
        this.loading = false;
        this.errorMsg = err?.status === 401
          ? 'Please log in to view your requests.'
          : (err?.error?.message || 'Could not load requests.');
      }
    });
  }

  filterRequests(filter: string) {
    this.activeFilter = filter;
    if (filter === 'All') {
      this.filteredRequests = [...this.requests];
    } else {
      this.filteredRequests = this.requests.filter(r => r.status === filter);
    }
  }

  viewRequestDetails(request: Request) {
    this.router.navigate(['/request-details', request.id]);
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'Confirmed': return 'green';
      case 'Pending':   return 'gold';
      case 'Cancelled': return 'red';
      case 'Completed': return 'blue';
      default:          return 'gray';
    }
  }

  private titleCase(s: string): string { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }
}
