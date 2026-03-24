import { FormControl } from '@angular/forms';

export type MovieGenre = '' | 'sci-fi' | 'drama' | 'thriller' | 'comedy';
export type MovieStatus = '' | 'watched' | 'watching' | 'planned';

export type MovieFormControls = {
  movieTitle: FormControl<string | null>;
  movieGenre: FormControl<MovieGenre | null>;
  movieStatus: FormControl<MovieStatus | null>;
  movieDescription: FormControl<string | null>;
};
