import { Component } from '@angular/core';
import { profile } from '../../data/portfolio-data';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly profile = profile;
}
