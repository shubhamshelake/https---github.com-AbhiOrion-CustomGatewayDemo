import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ErrorHandler } from '@angular/core';

import { AppComponent } from './app/app.component';
import { ErrorComponent  } from './app/error-page/error-page.component';
import { GlobalErrorHandler } from './app/core/global-error-handler.service';
import { httpErrorInterceptor } from './app/core/http-error.interceptor';

const routes: Routes = [
  { path: '', component: AppComponent },
  { path: 'error', component: ErrorComponent  },
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([httpErrorInterceptor])),
    { provide: ErrorHandler, useClass: GlobalErrorHandler },
  ],
});
