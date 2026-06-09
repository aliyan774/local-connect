import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: false
})
export class TabsPage implements OnInit {
  selectedTab: string = 'tab1';

  constructor(private router: Router) { }

  ngOnInit() {
  }

  setSelectedTab(tabName: string) {
    this.selectedTab = tabName;
  }

  onCenterButton() {
    this.router.navigate(['/bookservice']);
  }
}
