import { Component, OnInit } from '@angular/core';
import { AdminApiService } from '../../services/admin-api.service';

@Component({
  selector: 'app-admin-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss'],
  standalone: false,
})
export class AdminCategoriesComponent implements OnInit {
  categories: any[] = [];
  loading = true;

  showForm = false;
  editing: any = null;
  draft: any = { name: '', image: '', description: '', isActive: true };

  constructor(private api: AdminApiService) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.api.listCategories().subscribe({
      next: (data) => { this.categories = data || []; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  openNew() {
    this.editing = null;
    this.draft = { name: '', image: '', description: '', isActive: true };
    this.showForm = true;
  }

  openEdit(cat: any) {
    this.editing = cat;
    this.draft = { name: cat.name, image: cat.image, description: cat.description || '', isActive: cat.isActive !== false };
    this.showForm = true;
  }

  closeForm() { this.showForm = false; this.editing = null; }

  save() {
    if (!this.draft.name || !this.draft.image) {
      alert('Name and image are required.');
      return;
    }
    const obs = this.editing
      ? this.api.updateCategory(this.editing._id, this.draft)
      : this.api.createCategory(this.draft);
    obs.subscribe({
      next: () => { this.closeForm(); this.load(); },
      error: (err) => alert(err?.error?.message || 'Save failed')
    });
  }

  delete(cat: any) {
    if (!confirm(`Delete category "${cat.name}"?`)) return;
    this.api.deleteCategory(cat._id).subscribe({
      next: () => this.load(),
      error: (err) => alert(err?.error?.message || 'Delete failed')
    });
  }
}
