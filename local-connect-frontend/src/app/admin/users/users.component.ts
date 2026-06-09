import { Component, OnInit } from '@angular/core';
import { AdminApiService } from '../../services/admin-api.service';

@Component({
  selector: 'app-admin-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss'],
  standalone: false,
})
export class AdminUsersComponent implements OnInit {
  users: any[] = [];
  loading = true;
  filter = '';

  constructor(private api: AdminApiService) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.api.listUsers().subscribe({
      next: (data) => { this.users = data || []; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  get filteredUsers(): any[] {
    const t = this.filter.trim().toLowerCase();
    if (!t) return this.users;
    return this.users.filter(u =>
      (u.fullName || '').toLowerCase().includes(t) ||
      (u.email || '').toLowerCase().includes(t) ||
      (u.phoneNumber || '').toLowerCase().includes(t)
    );
  }

  deleteUser(user: any) {
    if (!confirm(`Delete user "${user.fullName}"?`)) return;
    this.api.deleteUser(user._id).subscribe({
      next: () => this.load(),
      error: (err) => alert(err?.error?.message || 'Failed to delete')
    });
  }

  toggleRole(user: any) {
    const newRole = user.role === 'admin' ? 'user' : 'admin';
    const verb = newRole === 'admin' ? 'Promote to admin' : 'Revoke admin';
    if (!confirm(`${verb}: "${user.fullName}"?`)) return;
    this.api.updateUserRole(user._id, newRole).subscribe({
      next: () => this.load(),
      error: (err) => alert(err?.error?.message || 'Failed to update role')
    });
  }
}
