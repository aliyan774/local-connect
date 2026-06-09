import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-onboarding',
  templateUrl: './onboarding.page.html',
  styleUrls: ['./onboarding.page.scss'],
  standalone: false
})
export class OnboardingPage implements OnInit {
  selected_onboard: string = 'first';
  selectedLanguage: string = 'en';

  constructor(private navCtrl: NavController, private translationService: TranslationService) { }

  ngOnInit() {
    // Set initial language
    this.translationService.setLanguage(this.selectedLanguage);
  }

  confirmSelection(next: string) {
    if (this.selected_onboard === 'first') {
      // Update language when confirming language selection
      this.translationService.setLanguage(this.selectedLanguage);
    }
    this.selected_onboard = next;
    if(next == "four"){
      this.navCtrl.navigateForward('/tutorials');
    }
  }

  translate(key: string): string {
    return this.translationService.translate(key);
  }
}
