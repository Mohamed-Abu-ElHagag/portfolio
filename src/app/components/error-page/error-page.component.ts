import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-error-page',
  standalone: true,
  imports: [],
  templateUrl: './error-page.component.html',
  styleUrl: './error-page.component.css',
})
export class ErrorPageComponent {
  constructor(private router: Router) {}
  zoom = false;
  portfolio() {
    this.zoom = true;
    setTimeout(() => {
      this.router.navigateByUrl('/user/home');
    }, 1000);
  }
}
