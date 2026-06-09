import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { NotificationAlertPageRoutingModule } from './notification-alert-routing.module';
import { NotificationAlertPage } from './notification-alert.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, NotificationAlertPageRoutingModule],
  declarations: [NotificationAlertPage]
})
export class NotificationAlertPageModule {}
