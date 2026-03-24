import { Component, EventEmitter, inject, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MovieFormControls } from './form.model';
import { MovieStorage } from '../services/movie-storage';
import { MovieFormValue } from '../services/movie-stoarge.model';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  movieStorage = inject(MovieStorage);
  movieForm: FormGroup<MovieFormControls> = new FormGroup<MovieFormControls>({
    movieTitle: new FormControl(''),
    movieGenre: new FormControl(''),
    movieStatus: new FormControl(''),
    movieDescription: new FormControl(''),
  });

  onSubmitMovieForm(): void {
    const rawValue = this.movieForm.getRawValue();
    const payload: MovieFormValue = {
      id: crypto.randomUUID(),
      movieTitle: rawValue.movieTitle ?? '',
      movieGenre: rawValue.movieGenre ?? '',
      movieStatus: rawValue.movieStatus ?? '',
      movieDescription: rawValue.movieDescription ?? '',
    };

    this.movieStorage.addMovie(payload);
    console.log(payload);
  }
  onClearMovieForm(): void {
    this.movieForm.reset({
      movieTitle: '',
      movieGenre: '',
      movieStatus: '',
      movieDescription: '',
    });
  }
}
