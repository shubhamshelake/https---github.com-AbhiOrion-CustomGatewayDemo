import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `
    <h1>Angular Error Handling PoC</h1>
    <button (click)="triggerRuntimeError()">Trigger Runtime Error</button>
    
    <router-outlet></router-outlet>
  `
})
export class AppComponent {
  constructor(private http: HttpClient) {}

  triggerRuntimeError() {
    throw new TypeError('Cannot read property of undefined');
  }

  triggerHttpError() {
    this.http.get('https://fake-api.com/404').subscribe();
  }
}
