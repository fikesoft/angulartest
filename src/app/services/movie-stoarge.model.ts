import { MovieGenre, MovieStatus } from '../form/form.model';

export interface MovieFormValue {
  id: string;
  movieTitle: string;
  movieGenre: MovieGenre;
  movieStatus: MovieStatus;
  movieDescription: string;
}
export type Notice = {
  id: string;
  message: string;
};
