import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { definePreset } from '@primeuix/themes';

import { routes } from './app.routes';

const MyPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50:  '#e0f7ff',
            100: '#b3e9ff',
            200: '#80daff',
            300: '#4dcbff',
            400: '#1abdff',
            500: '#00adee',
            600: '#009bd6',
            700: '#0084b8',
            800: '#006e99',
            900: '#00587a',
            950: '#00425c'
        }
    }
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    providePrimeNG({
      theme: {
        preset: MyPreset,
        options: {
          darkModeSelector: '.dark',
        },
      },
    }),
  ],
};
