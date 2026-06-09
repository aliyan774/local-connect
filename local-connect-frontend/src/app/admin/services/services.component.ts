import { Component, OnInit } from '@angular/core';
import { AdminApiService } from '../../services/admin-api.service';

@Component({
  selector: 'app-admin-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss'],
  standalone: false,
})
export class AdminServicesComponent implements OnInit {
  services: any[] = [];
  categories: any[] = [];
  loading = true;
  filterCategory = '';
  filterText = '';

  showForm = false;
  editing: any = null;
  draft: any = { name: '', description: '', imageUrl: '', category: '', price: 0 };

  constructor(private api: AdminApiService) {}

  ngOnInit() {
    this.api.listCategories().subscribe(c => { this.categories = c || []; });
    this.load();
  }

  load() {
    this.loading = true;
    this.api.listServices().subscribe({
      next: (data) => { this.services = data || []; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  get filtered(): any[] {
    return this.services.filter(s => {
      if (this.filterCategory && s.category !== this.filterCategory) return false;
      if (this.filterText) {
        const t = this.filterText.toLowerCase();
        return (s.name || '').toLowerCase().includes(t) || (s.description || '').toLowerCase().includes(t);
      }
      return true;
    });
  }

  openNew() {
    this.editing = null;
    this.draft = { name: '', description: '', imageUrl: '', category: this.filterCategory || (this.categories[0]?.name || ''), price: 0 };
    this.showForm = true;
  }

  openEdit(s: any) {
    this.editing = s;
    this.draft = { name: s.name, description: s.description, imageUrl: s.imageUrl, category: s.category, price: s.price };
    this.showForm = true;
  }

  closeForm() { this.showForm = false; this.editing = null; }

  save() {
    if (!this.draft.name || !this.draft.category || !this.draft.imageUrl) {
      alert('Name, category, and imageUrl are required.');
      return;
    }
    const obs = this.editing
      ? this.api.updateService(this.editing._id, this.draft)
      : this.api.createService(this.draft);
    obs.subscribe({
      next: () => { this.closeForm(); this.load(); },
      error: (err) => alert(err?.error?.message || 'Save failed')
    });
  }

  delete(s: any) {
    if (!confirm(`Delete service "${s.name}"?`)) return;
    this.api.deleteService(s._id).subscribe({
      next: () => this.load(),
      error: (err) => alert(err?.error?.message || 'Delete failed')
    });
  }
}
