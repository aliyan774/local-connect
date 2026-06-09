import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiServiceClient, ApiCategory, ApiService } from '../../services/api.service';

@Component({
  selector: 'app-bookservice',
  templateUrl: './bookservice.page.html',
  styleUrls: ['./bookservice.page.scss'],
  standalone: false
})
export class BookservicePage implements OnInit {
  categories: ApiCategory[] = [];
  services: ApiService[] = [];

  form = {
    category: '',
    service: '',
    estimatedCost: 0,
    date: '',
    time: '',
    location: '',
    additionalInstructions: '',
  };

  loadingCategories = false;
  loadingServices = false;
  submitting = false;
  errorMsg = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private api: ApiServiceClient,
  ) {}

  ngOnInit() {
    this.loadCategories();
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.form.category = params['category'];
        this.onCategoryChange();
      }
      if (params['service']) this.form.service = params['service'];
      if (params['price']) this.form.estimatedCost = +params['price'];
    });
  }

  private loadCategories() {
    this.loadingCategories = true;
    this.api.getCategories().subscribe({
      next: (data) => { this.categories = data || []; this.loadingCategories = false; },
      error: () => { this.loadingCategories = false; }
    });
  }

  onCategoryChange() {
    if (!this.form.category) { this.services = []; return; }
    this.loadingServices = true;
    this.api.getServicesByCategory(this.form.category).subscribe({
      next: (data) => {
        this.services = data || [];
        this.loadingServices = false;
        const match = this.services.find(s => s.name === this.form.service);
        if (match) this.form.estimatedCost = match.price;
      },
      error: () => { this.services = []; this.loadingServices = false; }
    });
  }

  onServiceChange() {
    const s = this.services.find(x => x.name === this.form.service);
    if (s) this.form.estimatedCost = s.price;
  }

  confirmBooking() {
    if (!this.form.category || !this.form.service || !this.form.date || !this.form.time || !this.form.location) {
      this.errorMsg = 'Please fill all required fields.';
      return;
    }
    this.submitting = true;
    this.errorMsg = '';
    this.api.createBooking(this.form).subscribe({
      next: (res) => {
        this.submitting = false;
        const id = res?.data?._id;
        this.router.navigate(['/bookingconfirm'], { queryParams: id ? { bookingId: id } : {} });
      },
      error: (err) => {
        this.submitting = false;
        this.errorMsg = err?.status === 401
          ? 'Please log in to book a service.'
          : (err?.error?.message || 'Could not create booking.');
      }
    });
  }
}
