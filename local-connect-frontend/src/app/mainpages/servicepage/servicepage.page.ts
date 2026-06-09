import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiServiceClient, ApiService } from '../../services/api.service';

interface Service {
  name: string;
  desc: string;
  price: number;
  icon: string;
}

@Component({
  selector: 'app-servicepage',
  templateUrl: './servicepage.page.html',
  styleUrls: ['./servicepage.page.scss'],
  standalone: false
})
export class ServicepagePage implements OnInit {
  categoryName: string = 'Plumbing';
  services: Service[] = [];
  loading: boolean = false;
  errorMsg: string = '';

  private categoryFallbackIcon: { [key: string]: string } = {
    'Plumbing':        'assets/plumbing.png',
    'Electrician':     'assets/electrician.png',
    'Carpentry':       'assets/carpentry.png',
    'Welding':         'assets/welder.png',
    'House Keeping':   'assets/house-keeping.png',
    'Painting':        'assets/painter.png',
    'Security':        'assets/security.png',
    'Gardening':       'assets/gardening.png',
    'HVAC Technician': 'assets/technician.png',
    'Gutter Cleaning': 'assets/gutter-cleaning.png',
    'Tailoring':       'assets/tailoring.png',
    'Beautician':      'assets/beautician.png',
    'Dry Cleaner':     'assets/dry-cleaner.png',
  };

  constructor(
    private navCtrl: NavController,
    private route: ActivatedRoute,
    private router: Router,
    private api: ApiServiceClient
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const cat = params['category'] || 'Plumbing';
      this.categoryName = cat;
      this.loadServices(cat);
    });
  }

  private loadServices(category: string) {
    this.loading = true;
    this.errorMsg = '';
    this.api.getServicesByCategory(category).subscribe({
      next: (data: ApiService[]) => {
        this.services = (data || []).map(s => ({
          name: s.name,
          desc: s.description,
          price: s.price,
          icon: s.imageUrl,
        }));
        this.loading = false;
      },
      error: (err) => {
        this.services = [];
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Could not load services. Please try again.';
      }
    });
  }

  bookservice(service: Service) {
    this.router.navigate(['/bookservice'], {
      queryParams: { category: this.categoryName, service: service.name, price: service.price }
    });
  }

  goBack() { this.navCtrl.back(); }
  search() {}

  onIconError(event: Event) {
    const target = event.target as HTMLImageElement;
    target.onerror = null;
    target.src = this.categoryFallbackIcon[this.categoryName] || 'assets/plumbing.png';
  }
}
