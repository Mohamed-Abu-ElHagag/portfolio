import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [],
  templateUrl: './intro.component.html',
  styleUrl: './intro.component.css',
})
export class IntroComponent {
  zoom = false;
  constructor(private router: Router) {}
  portfolio() {
    this.zoom = true;
    setTimeout(() => {
      this.router.navigateByUrl('/user/home');
    }, 1000);
  }
}
