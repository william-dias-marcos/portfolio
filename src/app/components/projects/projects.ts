import { Component } from '@angular/core';
import { projects } from '../../data/portfolio-data';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  protected readonly projects = projects;
}
