import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoggingService {
  logError(error: any) {
    console.warn('Logged Error:', error);
    // Optionally send to server
  }
}
