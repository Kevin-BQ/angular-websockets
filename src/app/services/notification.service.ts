// src/app/services/notification.service.ts
import { Injectable } from '@angular/core';
import { RxStomp } from '@stomp/rx-stomp';
import { Observable } from 'rxjs';
import { Message } from '@stomp/stompjs';
import { jwtDecode } from 'jwt-decode'; // <-- 1. Importar

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private rxStomp: RxStomp;
  private userId: string | null = null; // <-- 2. Para guardar nuestro ID

  constructor() {
    this.rxStomp = new RxStomp();
  }

  private MOCK_TOKEN = "eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJjVWlWNnFnRURLSEZqZ01jVnVRMTQ3LWhkUXBVZmhXMS1CWFJIZkQxdXVnIn0.eyJleHAiOjE3NjEwMDAyODEsImlhdCI6MTc2MDk5OTk4MSwianRpIjoiZTg1NDg0NTUtYTYxZS00NmM5LWFjNDQtNGQ4NWMzODgwYjg0IiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo5MDkwL3JlYWxtcy9ram8tY2FyZS1yZWFsbS1kZXYiLCJhdWQiOiJhY2NvdW50Iiwic3ViIjoiODNhMTJjYzgtYjdhYS00MmY4LTg4NzktNTVjZTBjZjc0ODNjIiwidHlwIjoiQmVhcmVyIiwiYXpwIjoia2pvLWNhcmUtY2xpZW50Iiwic2Vzc2lvbl9zdGF0ZSI6ImU3ZjQ0MjgxLWY4NjgtNGJlOC1iYzAzLWY5NGY1Mzk0ZmExOSIsImFjciI6IjEiLCJhbGxvd2VkLW9yaWdpbnMiOlsiaHR0cHM6Ly9ram8tbWluZC1jYXJlLm5ldGxpZnkuYXBwIiwiaHR0cDovL2xvY2FsaG9zdDo0MjAwIl0sInJlYWxtX2FjY2VzcyI6eyJyb2xlcyI6WyJvZmZsaW5lX2FjY2VzcyIsImFkbWluIiwidW1hX2F1dGhvcml6YXRpb24iLCJkZWZhdWx0LXJvbGVzLWtqby1jYXJlLXJlYWxtLWRldiJdfSwicmVzb3VyY2VfYWNjZXNzIjp7ImFjY291bnQiOnsicm9sZXMiOlsibWFuYWdlLWFjY291bnQiLCJtYW5hZ2UtYWNjb3VudC1saW5rcyIsInZpZXctcHJvZmlsZSJdfSwia2pvLWNhcmUtY2xpZW50Ijp7InJvbGVzIjpbImFkbWluX2NsaWVudF9yb2xlIl19fSwic2NvcGUiOiJlbWFpbCBwcm9maWxlIiwic2lkIjoiZTdmNDQyODEtZjg2OC00YmU4LWJjMDMtZjk0ZjUzOTRmYTE5IiwiZW1haWxfdmVyaWZpZWQiOnRydWUsIm5hbWUiOiJram9hZG1pbiBBZG1pbiIsInByZWZlcnJlZF91c2VybmFtZSI6Imtqby5hZG1pbkBnbWFpbC5jb20iLCJsb2NhbGUiOiJlcyIsImdpdmVuX25hbWUiOiJram9hZG1pbiIsImZhbWlseV9uYW1lIjoiQWRtaW4iLCJlbWFpbCI6Imtqby5hZG1pbkBnbWFpbC5jb20ifQ.JqXuGGafOlB3JQ2GI_7uWVtrx0xHR-r3Sp7BRKDbwKC2FjqXiM_6K7uoffjYi1y9-9ieyRtuMUqPhW6hoc3Z70bHvPjHoVHJZFnfKCqMyn96qxMcDTLegD7UzPfGeJKjVFc1xv0W5yOLFKX2szx5cRiDYgkxAVUnurivAtzZe57cQAr6dz0MrPA0XmtQkQQlAChVR7Z2DgulnTUgqnCx2317ntro5GyaHUWRoEITnfNsK__nnnoK-xy59xLIRTsb2b1wnbKz2FqPm68uouUHNzWZJzDryM4fuYmpBFDhQLydKFTi9nupxuKucNyRdzecGheGJnsYXmiWTqf0abVdXg";

  public connect() {
    const token = this.MOCK_TOKEN; 

    // 3. Decodificar el token para obtener el ID de usuario (sub)
    try {
      const decodedToken: any = jwtDecode(token);
      this.userId = decodedToken.sub; // <-- Guardamos el UUID
      console.log('Mi ID de usuario (sub) es:', this.userId);
    } catch (error) {
      console.error("Error al decodificar el token", error);
      return;
    }

    this.rxStomp.configure({
      brokerURL: 'ws://localhost:8080/ws-notifications',
      connectHeaders: { Authorization: `Bearer ${token}` },
      reconnectDelay: 5000,
      debug: (msg: string): void => {
        console.log(new Date(), msg);
      }
    });

    this.rxStomp.activate();
    console.log('Cliente WebSocket activado y conectando CON TOKEN MANUAL...');
  }

  // 4. Modificar el método watchNotifications
  public watchNotifications(): Observable<Message> {
    if (!this.userId) {
      throw new Error("El usuario no está autenticado, no se puede suscribir.");
    }
    
    // 5. Crear el destino explícito
    const destination = '/queue/notifications-' + this.userId;
    
    console.log('Suscribiendo al canal explícito:', destination);
    return this.rxStomp.watch(destination);
  }

  public disconnect() {
    this.rxStomp.deactivate();
    console.log('Cliente WebSocket desconectado.');
  }
}