import { Injectable } from '@angular/core';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faDownload } from '@fortawesome/free-solid-svg-icons';
import {
  faFacebook,
  faGithub,
  faLinkedin,
} from '@fortawesome/free-brands-svg-icons';
@Injectable({
  providedIn: 'root',
})
export class IconsService {
  constructor(private libraryFontawesome: FaIconLibrary) {
    this.libraryFontawesome.addIcons(faDownload, faFacebook, faGithub , faLinkedin);
  }
}
