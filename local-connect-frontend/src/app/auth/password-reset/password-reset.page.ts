import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-password-reset',
  templateUrl: './password-reset.page.html',
  styleUrls: ['./password-reset.page.scss'],
  standalone: false
})
export class PasswordResetPage {
  password: string = '';
  confirmPassword: string = '';
  showPassword: boolean = false;
  showConfirm: boolean = false;

  constructor(private navCtrl: NavController) {}

  resetPassword() {
    this.navCtrl.navigateRoot('/login');
  }

  goBack() {
    this.navCtrl.back();
  }
}
