import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ApiCategory {
  _id: string;
  name: string;
  image: string;
  description?: string;
  isActive?: boolean;
}

export interface ApiService {
  _id: string;
  name: string;
  description: string;
  imageUrl: string;
  category: string;
  price: number;
}

export interface ApiBooking {
  _id: string;
  category: string;
  service: string;
  estimatedCost: number;
  date: string;
  time: string;
  location: string;
  additionalInstructions?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  userId: string;
  createdAt: string;
  updatedAt?: string;
}

export interface ApiNotification {
  _id: string;
  userId: string;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

@Injectable({ providedIn: 'root' })
export class ApiServiceClient {
  private base = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ----- Public catalog -----
  getCategories(): Observable<ApiCategory[]> {
    return this.http.get<ApiCategory[]>(`${this.base}/categories`);
  }

  getServicesByCategory(category: string): Observable<ApiService[]> {
    return this.http.get<ApiService[]>(`${this.base}/services/category/${encodeURIComponent(category)}`);
  }

  getAllServices(): Observable<ApiService[]> {
    return this.http.get<ApiService[]>(`${this.base}/services`);
  }

  // ----- User bookings (current user) -----
  getMyBookings(): Observable<{ success: boolean; data: ApiBooking[] }> {
    return this.http.get<{ success: boolean; data: ApiBooking[] }>(`${this.base}/bookings/my-bookings`);
  }

  getBookingById(id: string): Observable<{ success: boolean; data: ApiBooking }> {
    return this.http.get<{ success: boolean; data: ApiBooking }>(`${this.base}/bookings/${id}`);
  }

  createBooking(payload: Partial<ApiBooking>): Observable<{ success: boolean; data: ApiBooking }> {
    return this.http.post<{ success: boolean; data: ApiBooking }>(`${this.base}/bookings`, payload);
  }

  cancelBooking(id: string): Observable<{ success: boolean; data: ApiBooking }> {
    return this.http.patch<{ success: boolean; data: ApiBooking }>(`${this.base}/bookings/${id}/cancel`, {});
  }

  // ----- Notifications -----
  getNotifications(): Observable<ApiNotification[]> {
    return this.http.get<ApiNotification[]>(`${this.base}/notifications/me`);
  }

  markAllNotificationsRead(): Observable<{ success: boolean; modified: number }> {
    return this.http.patch<{ success: boolean; modified: number }>(`${this.base}/notifications/me/read-all`, {});
  }

  // ----- Chat (user side) -----
  getMyChat(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/chat/me`);
  }

  sendChatMessage(payload: {
    text?: string;
    type?: string;
    audioLength?: string;
    attachment?: { kind: 'image' | 'audio' | 'file'; dataUrl: string; name?: string; size?: number; mimeType?: string };
    userId?: string;
  }): Observable<any> {
    return this.http.post<any>(`${this.base}/chat/send`, payload);
  }
}
