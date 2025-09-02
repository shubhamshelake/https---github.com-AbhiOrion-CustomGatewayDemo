import { ErrorHandler, Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  constructor(private router: Router) {}

  handleError(error: any): void {
    console.error('Global Error Caught:', error);
    this.router.navigate(['/error'], {
      state: {
        message: 'An unexpected error occurred.',
        raw: error.message || 'No details available',
      },
    });
  }
}
