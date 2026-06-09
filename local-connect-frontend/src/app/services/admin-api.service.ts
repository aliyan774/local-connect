import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AdminApiService {
  private readonly base = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ----- Users -----
  listUsers(): Observable<any[]> { return this.http.get<any[]>(`${this.base}/users`); }
  getUser(id: string): Observable<any> { return this.http.get<any>(`${this.base}/users/${id}`); }
  deleteUser(id: string): Observable<any> { return this.http.delete<any>(`${this.base}/users/${id}`); }

  // ----- Categories -----
  listCategories(): Observable<any[]> { return this.http.get<any[]>(`${this.base}/categories`); }
  createCategory(body: any): Observable<any> { return this.http.post<any>(`${this.base}/categories`, body); }
  updateCategory(id: string, body: any): Observable<any> { return this.http.put<any>(`${this.base}/categories/${id}`, body); }
  deleteCategory(id: string): Observable<any> { return this.http.delete<any>(`${this.base}/categories/${id}`); }

  // ----- Services -----
  listServices(): Observable<any[]> { return this.http.get<any[]>(`${this.base}/services`); }
  createService(body: any): Observable<any> { return this.http.post<any>(`${this.base}/services`, body); }
  updateService(id: string, body: any): Observable<any> { return this.http.put<any>(`${this.base}/services/${id}`, body); }
  deleteService(id: string): Observable<any> { return this.http.delete<any>(`${this.base}/services/${id}`); }

  // ----- Bookings -----
  listBookings(): Observable<any[]> { return this.http.get<any[]>(`${this.base}/bookings`); }
  confirmBooking(id: string): Observable<any> { return this.http.patch<any>(`${this.base}/bookings/admin/${id}/confirm`, {}); }
  cancelBooking(id: string): Observable<any> { return this.http.patch<any>(`${this.base}/bookings/admin/${id}/cancel`, {}); }
  completeBooking(id: string): Observable<any> { return this.http.patch<any>(`${this.base}/bookings/admin/${id}/complete`, {}); }
  deleteBooking(id: string): Observable<any> { return this.http.delete<any>(`${this.base}/bookings/admin/${id}`); }

  // ----- Notifications / Support -----
  listNotifications(): Observable<any[]> { return this.http.get<any[]>(`${this.base}/notifications`); }

  // ----- Chat (admin) -----
  listChatConversations(): Observable<any[]> { return this.http.get<any[]>(`${this.base}/chat/conversations`); }
  getChatForUser(userId: string): Observable<any[]> { return this.http.get<any[]>(`${this.base}/chat/messages/${userId}`); }
  sendAdminReply(userId: string, text: string): Observable<any> {
    return this.http.post<any>(`${this.base}/chat/send`, { userId, text, type: 'text' });
  }
  sendChatMessageRaw(payload: any): Observable<any> {
    return this.http.post<any>(`${this.base}/chat/send`, payload);
  }

  // ----- User role management -----
  updateUserRole(id: string, role: 'user' | 'admin'): Observable<any> {
    return this.http.patch<any>(`${this.base}/users/${id}/role`, { role });
  }
}
