import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  styleUrls: ['./tab4.page.scss'],
  standalone: false
})
export class Tab4Page implements OnInit {
  userProfile = {
    name: '',
    tagline: 'Local Connect Member',
    email: '',
    phone: '',
    location: ''
  };

  appVersion = '1.0';

  constructor(private router: Router, private auth: AuthService) {}

  ngOnInit() {
    const u = this.auth.currentUser as any;
    if (u) {
      this.userProfile = {
        name: u.fullName || '',
        tagline: u.role === 'admin' ? 'Local Connect Admin' : 'Local Connect Member',
        email: u.email || '',
        phone: u.phoneNumber || '',
        location: u.location || '',
      };
    }
  }

  closeProfile() { this.router.navigate(['/tabs/tab1']); }
  editProfile() { this.router.navigate(['/my-profile']); }
  navigateTo(route: string) { this.router.navigate([`/${route}`]); }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  openTerms() {}
  openPrivacy() {}
}
