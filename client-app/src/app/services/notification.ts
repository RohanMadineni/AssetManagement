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

    console.log(notification);
    this.notifications.update(list => {
      const index = list.findIndex(n => n.id === notification.id);
      if(index===-1) {
        return [notification, ...list];
      }
      else {
        const updated = [...list];
        updated[index] = notification;
        return updated;
      }
    });
    if(notification.is_read===0){
      // this.notifications.update(list => [
      //     notification,
      //     ...list
      // ]);
      
      this.toastr.success(notification.title + " " + notification.message, '', {
                            timeOut: 2000
                          }).onTap.subscribe(() => {this.markAsRead(notification.id);});
    }
    else {
      this.markAsReadLocally(notification.id);
    }
  }

  markAsRead(id: number) {
    this.http.put<any>(`${environment.apiUrl}/notifications/${id}`, {}).subscribe((res)=>{console.log(res);});

    this.markAsReadLocally(id);
  }
  markAsReadLocally(id: number) {
    this.notifications.update(list =>
      list.map(n => 
        n.id === id
        ? { ...n, is_read: 1}
        : n
      )
    )
  }

  unreadCount() {
    return this.notifications()
      .filter(n => !n.is_read)
      .length;
  }
}
  