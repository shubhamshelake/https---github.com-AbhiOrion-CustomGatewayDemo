import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-error',
  standalone: true,
  imports: [JsonPipe],
  template: `
    <h2>Oops! Something went wrong.</h2>
    <p>{{ message }}</p>

    <div *ngIf="raw">
      <h4>Debug Info:</h4>
      <pre>{{ raw | json }}</pre>
    </div>

    <button (click)="goHome()">Go Home</button>
  `
})
export class ErrorComponent {
  message = '';
  raw: any;

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras?.state as { message: string; raw: any };
    this.message = state?.message || 'Something went wrong.';
    this.raw = state?.raw;
  }

  goHome() {
    this.router.navigate(['/']);
  }
}
