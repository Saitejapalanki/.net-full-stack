import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie';
import { MovieHighlightDirective } from '../../directives/movie-highlight.directive';
import { TrendingMovieDirective } from '../../directives/trending-movie.directive';
import { DiscountPipe } from '../../pipes/discount.pipe';
import { MovieDurationPipe } from '../../pipes/movie-duration.pipe';

@Component({
  selector: 'app-movie-card',
  imports: [CommonModule, MovieHighlightDirective, TrendingMovieDirective, DiscountPipe, MovieDurationPipe],
  templateUrl: './movie-card.component.html',
  host: { class: 'd-block h-100' }
})
export class MovieCardComponent {
  @Input({ required: true }) movie!: Movie;
  @Output() booked = new EventEmitter<Movie>();
  @Output() viewed = new EventEmitter<Movie>();
  time = '';

  get ratingColor() {
    return this.movie.rating >= 8 ? 'green' : this.movie.rating >= 5 ? 'orange' : 'red';
  }
}
