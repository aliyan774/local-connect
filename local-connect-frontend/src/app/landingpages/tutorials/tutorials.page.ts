import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tutorials',
  templateUrl: './tutorials.page.html',
  styleUrls: ['./tutorials.page.scss'],
  standalone: false
})
export class TutorialsPage {
  currentSlide: number = 0;

  constructor(private router: Router) {}

  next() {
    if (this.currentSlide < 2) {
      this.currentSlide++;
    } else {
      this.finish();
    }
  }

  back() {
    if (this.currentSlide > 0) {
      this.currentSlide--;
    }
  }

  finish() {
    localStorage.setItem('onboardingComplete', 'true');
    this.router.navigateByUrl('/login');
  }
}
