import { Injectable, signal, inject } from '@angular/core';
import { SocketService } from './socket';
import { HttpClient } from '@angular/common/http';
import {ToastrService}  from 'ngx-toastr';
import { environment } from '../../environment';
export interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  is_read: number;
  created_at: string;
}

@Injectable({
  providedIn: 'root',
})

export class NotificationService {
  notifications = signal<Notification[]>([]);
  toastr = inject(ToastrService)!;
  constructor(private http:HttpClient, private socketService:SocketService){
    // this.loadNotifications();
    this.socketService.notification$.subscribe(
    notification => {
      this.add(notification);
    }
  );
  }
  
  loadNotifications() {

    this.http
      .get<Notification[]>(`${environment.apiUrl}/notifications/`)
      .subscribe(data => {
        this.notifications.set(data);
      });

  }
  add(notification: Notification) {
    this.notifications.update(list => [
        notification,
        ...list
    ]);
    // this.loadNotifications();
    this.toastr.success(notification.title + " " + notification.message).onTap.subscribe(() => {this.markAsRead(notification.id);});
  }

  markAsRead(id: number) {
    this.notifications.update(list =>
      list.map(n =>
        n.id === id
          ? { ...n, is_read: 1 }
          : n
      )
    );
    this.http.put<any>(`${environment.apiUrl}/notifications/${id}`, {}).subscribe((res)=>{console.log(res);this.loadNotifications();});
    
  }

  unreadCount() {
    return this.notifications()
      .filter(n => !n.is_read)
      .length;
  }
}
  