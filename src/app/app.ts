import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Form } from './form/form';
import { MoviesList } from './movies-list/movies-list';
import { MovieStorage } from './services/movie-storage';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Form, MoviesList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  storage = inject(MovieStorage);
}
