import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-otp-verification',
  templateUrl: './otp-verification.page.html',
  styleUrls: ['./otp-verification.page.scss'],
  standalone: false
})
export class OtpVerificationPage {
  digits: string[] = ['', '', '', ''];

  @ViewChildren('digitInput') inputs!: QueryList<ElementRef<HTMLInputElement>>;

  constructor(private navCtrl: NavController) {}

  onInput(index: number, event: any) {
    const value = (event.target.value || '').replace(/[^0-9]/g, '').slice(-1);
    this.digits[index] = value;
    event.target.value = value;
    if (value && index < this.digits.length - 1) {
      const next = this.inputs.toArray()[index + 1];
      next?.nativeElement.focus();
    }
  }

  onKeydown(index: number, event: KeyboardEvent) {
    if (event.key === 'Backspace' && !this.digits[index] && index > 0) {
      const prev = this.inputs.toArray()[index - 1];
      prev?.nativeElement.focus();
    }
  }

  verify() {
    this.navCtrl.navigateForward('/password-reset');
  }

  resend() {
    this.digits = ['', '', '', ''];
  }

  goBack() {
    this.navCtrl.back();
  }
}
