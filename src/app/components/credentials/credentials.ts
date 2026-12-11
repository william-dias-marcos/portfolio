import { Component } from '@angular/core';
import { certifications } from '../../data/portfolio-data';

@Component({
  selector: 'app-credentials',
  templateUrl: './credentials.html',
  styleUrl: './credentials.css',
})
export class Credentials {
  protected readonly certifications = certifications;
}
