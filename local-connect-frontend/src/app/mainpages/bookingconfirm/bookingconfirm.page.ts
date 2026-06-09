import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiServiceClient } from '../../services/api.service';

@Component({
  selector: 'app-bookingconfirm',
  templateUrl: './bookingconfirm.page.html',
  styleUrls: ['./bookingconfirm.page.scss'],
  standalone: false
})
export class BookingconfirmPage implements OnInit {
  bookingDetails: any = null;
  loading = false;
  errorMsg = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private api: ApiServiceClient,
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const id = params['bookingId'];
      if (id) this.load(id);
    });
  }

  private load(id: string) {
    this.loading = true;
    this.errorMsg = '';
    this.api.getBookingById(id).subscribe({
      next: (res) => {
        const b = res?.data;
        if (!b) { this.errorMsg = 'Booking not found.'; this.loading = false; return; }
        const cost = b.estimatedCost || 0;
        const tax = Math.round(cost * 0.05);
        this.bookingDetails = {
          category: b.category,
          service: b.service,
          dateTime: `${b.date}, ${b.time || ''}`.trim(),
          bookingId: `#${b._id.slice(-6).toUpperCase()}`,
          cost: `PKR ${cost}`,
          tax: `PKR ${tax}`,
          total: `PKR ${cost + tax}`,
          location: b.location,
          instructions: b.additionalInstructions || '',
        };
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Could not load booking.';
      }
    });
  }

  closeConfirmation() { this.router.navigate(['/tabs/tab1']); }
  gobackhome() { this.router.navigate(['/tabs/tab2']); }
}
