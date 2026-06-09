import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.page.html',
  styleUrls: ['./forget-password.page.scss'],
  standalone: false
})
export class ForgetPasswordPage {
  email: string = '';

  constructor(private navCtrl: NavController) {}

  sendCode() {
    this.navCtrl.navigateForward('/otp-verification');
  }

  goBack() {
    this.navCtrl.back();
  }
}
