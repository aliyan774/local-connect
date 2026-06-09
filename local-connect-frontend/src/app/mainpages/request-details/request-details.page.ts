import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiServiceClient } from '../../services/api.service';

interface RequestDetails {
  serviceName: string;
  bookingId: string;
  location: string;
  dateTime: string;
  serviceCost: string;
  tax: string;
  total: string;
  paymentMethod: string;
  status: string;
  instructions: string;
}

@Component({
  selector: 'app-request-details',
  templateUrl: './request-details.page.html',
  styleUrls: ['./request-details.page.scss'],
  standalone: false
})
export class RequestDetailsPage implements OnInit {
  requestId: string = '';
  requestDetails: RequestDetails | null = null;
  loading = false;
  errorMsg = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: ApiServiceClient,
  ) {}

  ngOnInit() {
    this.requestId = this.route.snapshot.paramMap.get('id') || '';
    if (this.requestId) this.load(this.requestId);
  }

  private load(id: string) {
    this.loading = true;
    this.errorMsg = '';
    this.api.getBookingById(id).subscribe({
      next: (res) => {
        const b = res?.data;
        if (!b) { this.errorMsg = 'Request not found.'; this.loading = false; return; }
        const cost = b.estimatedCost || 0;
        const tax = Math.round(cost * 0.05);
        this.requestDetails = {
          serviceName: b.service,
          bookingId: `#${b._id.slice(-6).toUpperCase()}`,
          location: b.location,
          dateTime: `${b.date}, ${b.time || ''}`.trim(),
          serviceCost: `PKR ${cost}`,
          tax: `PKR ${tax}`,
          total: `PKR ${cost + tax}`,
          paymentMethod: 'Cash on Work Done',
          status: this.titleCase(b.status),
          instructions: b.additionalInstructions || '',
        };
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Could not load request.';
      }
    });
  }

  closeDetails() { this.router.navigate(['/my-requests']); }
  callTechnician() {}

  private titleCase(s: string): string { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }
}
