import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { ApiServiceClient } from '../../services/api.service';

@Component({
  selector: 'app-service-details',
  templateUrl: './service-details.page.html',
  styleUrls: ['./service-details.page.scss'],
  standalone: false
})
export class ServiceDetailsPage implements OnInit {
  service: any = null;
  loading = false;
  errorMsg = '';

  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private api: ApiServiceClient,
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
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
        const slug = (b.service || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        this.service = {
          id: b._id,
          name: b.service,
          icon: `assets/${slug}.png`,
          date: `${b.date} ${b.time || ''}`.trim(),
          status: this.titleCase(b.status),
          price: b.estimatedCost,
          duration: '—',
          address: b.location,
          description: b.additionalInstructions || 'No additional notes.',
          rating: 0,
        };
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Could not load booking.';
      }
    });
  }

  goBack() { this.navCtrl.back(); }
  bookAgain() { this.navCtrl.navigateForward('/bookservice'); }

  private titleCase(s: string): string { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }
}
