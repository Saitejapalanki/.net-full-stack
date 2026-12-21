import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieCardComponent } from '../movie-card/movie-card.component';
import { MOVIES } from '../../data/movies';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-movies',
  imports: [CommonModule, MovieCardComponent],
  templateUrl: './movies.component.html'
})
export class MoviesComponent {
  movies = MOVIES;
  languages = ['All', ...new Set(MOVIES.map(m => m.language))];
  statuses = ['All', 'Now Showing', 'Coming Soon', 'Housefull'];
  language = 'All';
  status = 'All';
  selected?: Movie;
  message = '';

  get filtered(): Movie[] {
    return this.movies.filter(m =>
      (this.language === 'All' || m.language === this.language) &&
      (this.status === 'All' || m.status === this.status));
  }

  book(movie: Movie) {
    if (movie.status !== 'Now Showing' || movie.seats <= 0) return;
    movie.seats--;
    if (movie.seats === 0) movie.status = 'Housefull';
    this.message = `1 ticket booked for ${movie.name}. Seats left: ${movie.seats}`;
  }
}
