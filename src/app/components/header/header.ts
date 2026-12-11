import { Component } from '@angular/core';
import { profile } from '../../data/portfolio-data';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly profile = profile;

  protected readonly links = [
    { href: '#sobre', label: 'sobre' },
    { href: '#projetos', label: 'projetos' },
    { href: '#stack', label: 'stack' },
    { href: '#certificacoes', label: 'certificações' },
    { href: '#contato', label: 'contato' },
  ];
}
