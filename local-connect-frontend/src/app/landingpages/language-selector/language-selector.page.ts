import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';

interface Language {
  code: string;
  name: string;
  native: string;
}

@Component({
  selector: 'app-language-selector',
  templateUrl: './language-selector.page.html',
  styleUrls: ['./language-selector.page.scss'],
  standalone: false
})
export class LanguageSelectorPage {
  languages: Language[] = [
    { code: 'en', name: 'English',  native: 'English' },
    { code: 'ur', name: 'Urdu',     native: 'اردو' },
    { code: 'ar', name: 'Arabic',   native: 'العربية' },
    { code: 'es', name: 'Spanish',  native: 'Español' },
    { code: 'fr', name: 'French',   native: 'Français' },
    { code: 'hi', name: 'Hindi',    native: 'हिन्दी' },
  ];

  selectedCode: string = 'en';

  constructor(private navCtrl: NavController) {}

  select(code: string) {
    this.selectedCode = code;
  }

  next() {
    this.navCtrl.navigateForward('/notification-alert');
  }
}
