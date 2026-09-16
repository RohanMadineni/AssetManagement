import { Injectable, signal } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { NotificationService } from './notification';
import { environment } from '../../environment';
import { Notification } from './notification';
// import { Notification } from '../interfaces/notification';
import { Subject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})

// export class SocketService {

//   currentUser = signal<any>(null);
//   private socket!: Socket;
//   private notificationSubject = new Subject<Notification>();
//   notification$ = this.notificationSubject.asObservable();

//   constructor() {

//     const user = localStorage.getItem('user');

//     if (user) {
//       this.currentUser.set(JSON.parse(user));
//     // }

//       this.socket = io(`${environment.socketUrl}`, {
//         transports: ['websocket'],
//         query: {
//           user_id: this.currentUser().id
//         },
//       },);


//       this.socket.on('notification', (body: Notification) => {
//         this.notificationSubject.next(body);
//       });
//     }
//   }
// }
export class SocketService {

  currentUser = signal<any>(null);
  private socket!: Socket;
  private notificationSubject = new Subject<Notification>();
  notification$ = this.notificationSubject.asObservable();

  // constructor() {

  //   const user = localStorage.getItem('user');

  //   if (user) {
  //     this.currentUser.set(JSON.parse(user));
  //   // }

  //     this.socket = io(`${environment.socketUrl}`, {
  //       transports: ['websocket'],
  //       query: {
  //         user_id: this.currentUser().id
  //       },
  //     },);


  //     this.socket.on('notification', (body: Notification) => {
  //       this.notificationSubject.next(body);
  //     });
  //   }
  // }
  connect() {
    if (this.socket) {
      return;
    }
    const user = localStorage.getItem('user');
    
    if (user) {
      this.currentUser.set(JSON.parse(user));

      this.socket = io(`${environment.socketUrl}`, {
        transports: ['websocket'],
        query: {
          user_id: this.currentUser().id
        },
      },);

      this.socket.connect();

      this.socket.on('notification', (body: Notification) => {
        this.notificationSubject.next(body);
      });
    }  
  }

  disconnect() {

    this.socket?.disconnect();

    // this.socket = null;
    this.currentUser.set(null);
  }
}
