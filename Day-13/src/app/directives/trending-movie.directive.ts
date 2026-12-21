import { Directive, HostBinding, Input } from '@angular/core';

@Directive({ selector: '[appTrendingMovie]' })
export class TrendingMovieDirective {
  @Input('appTrendingMovie') rating = 0;

  @HostBinding('style.border') get border() {
    return this.rating >= 8.5 ? '3px solid #dc3545' : null;
  }
}
