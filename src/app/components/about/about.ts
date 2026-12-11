import { Component } from '@angular/core';
import { about } from '../../data/portfolio-data';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly about = about;
}
