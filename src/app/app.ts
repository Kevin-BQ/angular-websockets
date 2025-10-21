// src/app/app.ts
import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Subscription } from 'rxjs';
import { NotificationService } from './services/notification.service';
// ¡YA NO NECESITAMOS KEYCLOAK AQUÍ!
// import { KeycloakService } from 'keycloak-angular'; 
// import { KeycloakProfile } from 'keycloak-js'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {
  
  notifications = signal<any[]>([]);
  private notificationSubscription: Subscription | undefined;

  // ¡YA NO NECESITAMOS KEYCLOAK AQUÍ!
  constructor(private notificationService: NotificationService) {}

  // ngOnInit ya no es 'async'
  ngOnInit() {
    // 1. CONECTAR directamente
    this.notificationService.connect();

    // 2. Escuchar notificaciones
    this.notificationSubscription = this.notificationService.watchNotifications()
      .subscribe((message) => {
        console.log('¡Mensaje recibido!', message.body);
        const newNotification = JSON.parse(message.body);
        this.notifications.update(list => [newNotification, ...list]);
      });
  }

  // ¡YA NO NECESITAMOS LOS MÉTODOS DE LOGIN/LOGOUT!

  ngOnDestroy() {
    if (this.notificationSubscription) {
      this.notificationSubscription.unsubscribe();
    }
    this.notificationService.disconnect();
  }
}