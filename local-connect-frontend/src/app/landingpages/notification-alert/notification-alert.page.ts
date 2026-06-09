import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-notification-alert',
  templateUrl: './notification-alert.page.html',
  styleUrls: ['./notification-alert.page.scss'],
  standalone: false
})
export class NotificationAlertPage {
  constructor(private navCtrl: NavController) {}

  allow() {
    this.navCtrl.navigateForward('/location-access');
  }

  skip() {
    this.navCtrl.navigateForward('/location-access');
  }
}
