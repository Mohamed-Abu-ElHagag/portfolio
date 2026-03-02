import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavComponent } from '../shared/nav/nav.component';
import { FooterComponent } from '../shared/footer/footer.component';

@Component({
  selector: 'app-layout-user',
  standalone: true,
  imports: [RouterOutlet, NavComponent, FooterComponent],
  templateUrl: './layout-user.component.html',
  styleUrl: './layout-user.component.css'
})
export class LayoutUserComponent {

}
