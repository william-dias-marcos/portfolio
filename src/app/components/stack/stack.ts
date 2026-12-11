import { Component } from '@angular/core';
import { stackGroups } from '../../data/portfolio-data';

@Component({
  selector: 'app-stack',
  templateUrl: './stack.html',
  styleUrl: './stack.css',
})
export class Stack {
  protected readonly groups = stackGroups;
}
