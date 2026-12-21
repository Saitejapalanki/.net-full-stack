import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, Subscription } from 'rxjs';
import { Show } from '../../models/show';
import { ShowService } from '../../services/show.service';
import { ShowCardComponent } from '../show-card/show-card.component';

@Component({
  selector: 'app-shows',
  imports: [CommonModule, FormsModule, ShowCardComponent],
  templateUrl: './shows.component.html'
})
export class ShowsComponent implements OnInit, OnDestroy {
  private service = inject(ShowService);
  private request?: Subscription;
  shows: Show[] = [];
  query = ''; language = ''; genre = ''; status = ''; rating = 0;
  loading = false;
  error = '';

  ngOnInit() { this.load(this.service.getAllShows()); }
  ngOnDestroy() { this.request?.unsubscribe(); }

  search() {
    const q = this.query.trim();
    this.language = this.genre = this.status = '';
    this.rating = 0;
    this.load(q ? this.service.searchShows(q) : this.service.getAllShows());
  }

  private load(source: Observable<Show[]>) {
    this.request?.unsubscribe();
    this.loading = true;
    this.error = '';
    this.request = source.subscribe({
      next: data => { this.shows = data; this.loading = false; },
      error: () => { this.error = 'Could not load shows. Check your internet connection and try again.'; this.loading = false; }
    });
  }

  private unique(values: (string | null)[]) {
    return [...new Set(values.filter((v): v is string => !!v))].sort();
  }
  get languages() { return this.unique(this.shows.map(s => s.language)); }
  get genres() { return this.unique(this.shows.flatMap(s => s.genres)); }
  get statuses() { return this.unique(this.shows.map(s => s.status)); }

  get filtered() {
    return this.shows.filter(s =>
      (!this.language || s.language === this.language) &&
      (!this.genre || s.genres.includes(this.genre)) &&
      (!this.status || s.status === this.status) &&
      (!this.rating || (s.rating.average ?? 0) >= this.rating));
  }
}
