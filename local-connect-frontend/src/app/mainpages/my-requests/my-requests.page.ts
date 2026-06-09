import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ApiServiceClient, ApiBooking } from '../../services/api.service';

interface Request {
  id: string;
  service: string;
  date: string;
  status: string;
  price: number;
  icon: string;
}

@Component({
  selector: 'app-my-requests',
  templateUrl: './my-requests.page.html',
  styleUrls: ['./my-requests.page.scss'],
  standalone: false
})
export class MyRequestsPage implements OnInit {
  filter: 'all' | 'pending' | 'completed' = 'all';
  requests: Request[] = [];
  loading = false;
  errorMsg = '';

  constructor(private navCtrl: NavController, private api: ApiServiceClient) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.errorMsg = '';
    this.api.getMyBookings().subscribe({
      next: (res) => {
        const data: ApiBooking[] = res?.data || [];
        this.requests = data.map(b => ({
          id: b._id,
          service: b.service,
          date: b.date,
          status: this.titleCase(b.status),
          price: b.estimatedCost || 0,
          icon: this.iconFor(b.service, b.category),
        }));
        this.loading = false;
      },
      error: (err) => {
        this.requests = [];
        this.loading = false;
        this.errorMsg = err?.status === 401
          ? 'Please log in to view your requests.'
          : (err?.error?.message || 'Could not load requests.');
      }
    });
  }

  setFilter(f: 'all' | 'pending' | 'completed') { this.filter = f; }

  get filteredRequests(): Request[] {
    if (this.filter === 'pending') {
      return this.requests.filter(r => ['Pending', 'Confirmed', 'In Progress'].includes(r.status));
    }
    if (this.filter === 'completed') {
      return this.requests.filter(r => r.status === 'Completed');
    }
    return this.requests;
  }

  open(r: Request) { this.navCtrl.navigateForward(['/request-details', r.id]); }
  goBack() { this.navCtrl.back(); }
  statusClass(status: string): string { return 'status-' + status.toLowerCase().replace(/\s+/g, '-'); }

  private titleCase(s: string): string { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }

  private iconFor(service: string, category: string): string {
    const slug = (service || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return `assets/${slug}.png`;
  }
}
