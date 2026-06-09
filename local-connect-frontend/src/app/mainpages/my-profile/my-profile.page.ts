import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-my-profile',
  templateUrl: './my-profile.page.html',
  styleUrls: ['./my-profile.page.scss'],
  standalone: false
})
export class MyProfilePage implements OnInit {
  user = { fullName: '', email: '', phone: '', address: '' };
  isEditing: boolean = false;
  saving: boolean = false;

  constructor(
    private navCtrl: NavController,
    private auth: AuthService,
    private http: HttpClient,
  ) {}

  ngOnInit() {
    const u = this.auth.currentUser;
    if (u) {
      this.user = {
        fullName: u.fullName || '',
        email: u.email || '',
        phone: u.phoneNumber || '',
        address: (u as any).location || '',
      };
    }
  }

  toggleEdit() { this.isEditing = !this.isEditing; }

  save() {
    this.saving = true;
    const payload = {
      fullName: this.user.fullName,
      email: this.user.email,
      phoneNumber: this.user.phone,
      location: this.user.address,
    };
    this.http.put(`${environment.apiUrl}/auth/profile`, payload).subscribe({
      next: () => { this.saving = false; this.isEditing = false; },
      error: (err) => { this.saving = false; alert(err?.error?.message || 'Save failed'); }
    });
  }

  goBack() { this.navCtrl.back(); }
}
