import { Component, OnInit } from '@angular/core';
import { AdminApiService } from '../../services/admin-api.service';

@Component({
  selector: 'app-admin-bookings',
  templateUrl: './bookings.component.html',
  styleUrls: ['./bookings.component.scss'],
  standalone: false,
})
export class AdminBookingsComponent implements OnInit {
  bookings: any[] = [];
  loading = true;
  filter: 'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled' = 'all';

  constructor(private api: AdminApiService) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.api.listBookings().subscribe({
      next: (data) => { this.bookings = data || []; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  get filtered(): any[] {
    if (this.filter === 'all') return this.bookings;
    return this.bookings.filter(b => b.status === this.filter);
  }

  setFilter(f: typeof this.filter) { this.filter = f; }

  confirm(b: any) { this.api.confirmBooking(b._id).subscribe({ next: () => this.load(), error: e => alert(e?.error?.message || 'Failed') }); }
  cancel(b: any)  { if (!confirm('Cancel this booking?')) return; this.api.cancelBooking(b._id).subscribe({ next: () => this.load(), error: e => alert(e?.error?.message || 'Failed') }); }
  complete(b: any){ this.api.completeBooking(b._id).subscribe({ next: () => this.load(), error: e => alert(e?.error?.message || 'Failed') }); }
  delete(b: any) {
    if (!confirm(`Permanently delete booking #${b._id.slice(-6)} (${b.service})? This cannot be undone.`)) return;
    this.api.deleteBooking(b._id).subscribe({ next: () => this.load(), error: e => alert(e?.error?.message || 'Failed') });
  }

  count(status: string): number {
    if (status === 'all') return this.bookings.length;
    return this.bookings.filter(b => b.status === status).length;
  }
}
