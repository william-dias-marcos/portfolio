import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Projects } from './components/projects/projects';
import { Stack } from './components/stack/stack';
import { Credentials } from './components/credentials/credentials';
import { Contact } from './components/contact/contact';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, About, Projects, Stack, Credentials, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
