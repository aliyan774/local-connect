import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-location-access',
  templateUrl: './location-access.page.html',
  styleUrls: ['./location-access.page.scss'],
  standalone: false
})
export class LocationAccessPage {
  constructor(private navCtrl: NavController) {}

  allow() {
    this.navCtrl.navigateForward('/tutorials');
  }

  skip() {
    this.navCtrl.navigateForward('/tutorials');
  }
}
