import { Component, OnInit } from '@angular/core';
import { ApiServiceClient, ApiNotification } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { BadgeService } from '../../services/badge.service';

interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

@Component({
  selector: 'app-notification',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
  standalone: false
})
export class NotificationPage implements OnInit {
  notifications: Notification[] = [];
  loading = false;
  errorMsg = '';

  constructor(private api: ApiServiceClient, private auth: AuthService, private badges: BadgeService) {}

  ngOnInit() {
    this.load();
  }

  private load() {
    this.loading = true;
    this.errorMsg = '';
    this.api.getNotifications().subscribe({
      next: (data) => {
        const myId = this.auth.currentUser?.id;
        const list: ApiNotification[] = Array.isArray(data) ? data : [];
        this.notifications = list
          .filter(n => !myId || !n.userId || n.userId === myId)
          .map(n => ({
            id: n._id,
            title: n.title,
            message: n.message,
            timestamp: new Date(n.timestamp).toLocaleString(),
            isRead: !!n.isRead,
          }));
        this.loading = false;
      },
      error: (err) => {
        this.notifications = [];
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Could not load notifications.';
      }
    });
  }

  markAllAsRead() {
    this.api.markAllNotificationsRead().subscribe({
      next: () => {
        this.notifications.forEach(n => n.isRead = true);
        this.badges.clearNotif();
        this.badges.refresh();
      },
      error: () => {
        this.notifications.forEach(n => n.isRead = true);
      }
    });
  }
}
