// src/app/app.config.ts
import { ApplicationConfig, /* APP_INITIALIZER, */ provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
// import { KeycloakService, KeycloakAngularModule } from 'keycloak-angular';

// function initializeKeycloak(keycloak: KeycloakService) {
//   ... (TODA LA FUNCIÓN COMENTADA) ...
// }

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(), 
    
    // --- TODO ESTO COMENTADO ---
    // KeycloakAngularModule,
    // KeycloakService,
    // {
    //   provide: APP_INITIALIZER,
    //   useFactory: initializeKeycloak,
    //   multi: true,
    //   deps: [KeycloakService]
    // }
    // --- FIN DE LO COMENTADO ---
  ]
};