import { Component, OnInit } from '@angular/core';
import { Platform } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit {
  constructor(private platform: Platform) {}

  ngOnInit() {
    // Force light theme
    document.body.classList.remove('dark');
    document.body.classList.add('light');
    
    // Handle Android status bar
    if (this.platform.is('android')) {
      this.platform.ready().then(() => {
        // Add safe area padding for Android
        document.body.style.setProperty('--ion-safe-area-top', '24px');
      });
    }
  }
}
