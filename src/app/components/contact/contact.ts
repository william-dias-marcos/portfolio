import { Component } from '@angular/core';
import { profile } from '../../data/portfolio-data';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
}
