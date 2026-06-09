import { Injectable, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class BadgeService implements OnDestroy {
  private chatUnread$ = new BehaviorSubject<number>(0);
  private notifUnread$ = new BehaviorSubject<number>(0);

  chatUnread = this.chatUnread$.asObservable();
  notifUnread = this.notifUnread$.asObservable();

  private timer: any = null;

  constructor(private http: HttpClient, private auth: AuthService) {}

  start(intervalMs: number = 15000) {
    this.refresh();
    if (this.timer) clearInterval(this.timer);
    this.timer = setInterval(() => this.refresh(), intervalMs);
  }

  stop() {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
  }

  ngOnDestroy() { this.stop(); }

  refresh() {
    if (!this.auth.isAuthenticated) {
      this.chatUnread$.next(0);
      this.notifUnread$.next(0);
      return;
    }
    this.http.get<{ count: number }>(`${environment.apiUrl}/chat/unread-count`).subscribe({
      next: (res) => this.chatUnread$.next(res?.count || 0),
      error: () => this.chatUnread$.next(0),
    });
    this.http.get<{ count: number }>(`${environment.apiUrl}/notifications/unread-count`).subscribe({
      next: (res) => this.notifUnread$.next(res?.count || 0),
      error: () => this.notifUnread$.next(0),
    });
  }

  clearChat() { this.chatUnread$.next(0); }
  clearNotif() { this.notifUnread$.next(0); }
}
