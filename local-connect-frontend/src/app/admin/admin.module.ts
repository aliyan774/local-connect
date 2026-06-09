import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { AdminRoutingModule } from './admin-routing.module';

import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { AdminDashboardComponent } from './dashboard/dashboard.component';
import { AdminUsersComponent } from './users/users.component';
import { AdminCategoriesComponent } from './categories/categories.component';
import { AdminServicesComponent } from './services/services.component';
import { AdminBookingsComponent } from './bookings/bookings.component';
import { AdminChatsComponent } from './chats/chats.component';

@NgModule({
  declarations: [
    AdminLayoutComponent,
    AdminDashboardComponent,
    AdminUsersComponent,
    AdminCategoriesComponent,
    AdminServicesComponent,
    AdminBookingsComponent,
    AdminChatsComponent,
  ],
  imports: [CommonModule, FormsModule, IonicModule, AdminRoutingModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AdminModule {}
