import { Component, inject } from '@angular/core';
import { MovieStorage } from '../services/movie-storage';

@Component({
  selector: 'app-movies-list',
  imports: [],
  templateUrl: './movies-list.html',
  styleUrl: './movies-list.css',
})
export class MoviesList {
  protected readonly storage = inject(MovieStorage);
  protected readonly movieItems = this.storage.movies;
}
