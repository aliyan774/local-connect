import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceClient, ApiCategory } from '../services/api.service';
import { BadgeService } from '../services/badge.service';

interface Category {
  name: string;
  image: string;
}

@Component({
  selector: 'app-tab2',
  templateUrl: './tab2.page.html',
  styleUrls: ['./tab2.page.scss'],
  standalone: false
})
export class Tab2Page implements OnInit {
  categories: Category[] = [];
  filteredCategories: Category[] = [];
  searchTerm: string = '';
  loading: boolean = false;

  constructor(private router: Router, private api: ApiServiceClient, public badges: BadgeService) {}

  ngOnInit() {
    this.loadCategories();
    this.badges.start();
  }

  private loadCategories() {
    this.loading = true;
    this.api.getCategories().subscribe({
      next: (data: ApiCategory[]) => {
        this.categories = data.map(c => ({ name: c.name, image: c.image }));
        this.filteredCategories = [...this.categories];
        this.loading = false;
      },
      error: () => {
        this.categories = [];
        this.filteredCategories = [];
        this.loading = false;
      }
    });
  }

  getCat(category: Category) {
    this.router.navigate(['/tabs/servicepage'], {
      queryParams: { category: category.name }
    });
  }

  goToNoti() {
    this.router.navigate(['/notification']);
  }

  goTOChat() {
    this.router.navigate(['/live-chat']);
  }

  filterCategories(event: any) {
    const term = (event?.target?.value || '').toLowerCase();
    this.filteredCategories = this.categories.filter(c =>
      c.name.toLowerCase().includes(term)
    );
  }
}
