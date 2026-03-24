import { Injectable, signal } from '@angular/core';
import { MovieFormValue, Notice } from './movie-stoarge.model';

@Injectable({
  providedIn: 'root',
})
export class MovieStorage {
  private readonly _movies = signal<MovieFormValue[]>(this.readFromStorage());
  private readonly _notice = signal<Notice[]>([]);
  readonly movies = this._movies.asReadonly();
  readonly notice = this._notice.asReadonly();

  protected getStorageItem(): string | null {
    return localStorage.getItem('movie');
  }

  addMovie(movie: MovieFormValue): void {
    this._movies.update((list) => {
      const updated = [...list, movie];
      localStorage.setItem('movie', JSON.stringify(updated));
      return updated;
    });
  }
  removeFromStorageById(id: string): void {
    this._movies.update((list) => {
      const updated = list.filter((item) => item.id !== id);
      localStorage.setItem('movie', JSON.stringify(updated));
      return updated;
    });
    const noticeId = crypto.randomUUID();
    this._notice.update((notifications) => [
      ...notifications,
      { id: noticeId, message: 'Movie deleted successfully' },
    ]);

    setTimeout(() => {
      this._notice.update((notifications) => notifications.filter((n) => n.id !== noticeId));
    }, 2000);
  }

  readFromStorage(): MovieFormValue[] {
    const raw = this.getStorageItem();
    if (!raw) return [];
    try {
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as MovieFormValue[]) : [];
    } catch {
      return [];
    }
  }

  getFromStorageById(id: string): MovieFormValue | null {
    return null;
  }
}
