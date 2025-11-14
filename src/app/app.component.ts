import { Component } from '@angular/core';
import { NavbarComponent } from "./components/navbar/navbar.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, RouterOutlet],
  template: `
    <app-navbar />
    <main class="content">
      <router-outlet></router-outlet>
    </main>
  `,
  // styleUrls: ['./app.component.css']
})
export class AppComponent {}