import { Component } from '@angular/core';
import { IconsService } from '../../services/icons.service';
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
@Component({
  selector: 'app-connect',
  standalone: true,
  imports: [FaIconComponent],
  templateUrl: './connect.component.html',
  styleUrl: './connect.component.css'
})
export class ConnectComponent {
constructor(private icons : IconsService){
}
}
