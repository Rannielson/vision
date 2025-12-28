import { ApplicationConfig, provideBrowserGlobalErrorListeners, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideIcons } from '@ng-icons/core';
import { LucideAngularModule, Plus, SlidersHorizontal } from 'lucide-angular';
import { authInterceptor } from './core/auth/interceptors/auth.interceptor';
import {
  remixAddLine,
  remixBuildingLine,
  remixLoginBoxLine,
  remixMore2Fill,
  remixSaveLine,
  remixArrowLeftLine,
  remixUploadCloud2Line,
  remixHomeLine,
  remixRobot2Line,
  remixFileListLine,
  remixWallet3Line,
  remixFileTextLine,
  remixPieChartLine,
  remixSettingsLine,
  remixQuestionLine,
  remixVipCrownLine,
  remixLogoutBoxLine
} from '@ng-icons/remixicon';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withFetch(), withInterceptors([authInterceptor])),
    provideAnimations(),
    importProvidersFrom(LucideAngularModule.pick({ Plus, SlidersHorizontal })),
    provideIcons({
      remixAddLine,
      remixBuildingLine,
      remixLoginBoxLine,
      remixMore2Fill,
      remixSaveLine,
      remixArrowLeftLine,
      remixUploadCloud2Line,
      remixHomeLine,
      remixRobot2Line,
      remixFileListLine,
      remixWallet3Line,
      remixFileTextLine,
      remixPieChartLine,
      remixSettingsLine,
      remixQuestionLine,
      remixVipCrownLine,
      remixLogoutBoxLine
    })
  ]
};
