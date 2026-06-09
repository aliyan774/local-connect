import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { LanguageSelectorPageRoutingModule } from './language-selector-routing.module';
import { LanguageSelectorPage } from './language-selector.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, LanguageSelectorPageRoutingModule],
  declarations: [LanguageSelectorPage]
})
export class LanguageSelectorPageModule {}
