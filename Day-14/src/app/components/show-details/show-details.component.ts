import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Show } from '../../models/show';
import { ShowService } from '../../services/show.service';
import { GenreFormatPipe, RatingStatusPipe, RuntimeFormatPipe, ShowStatusPipe } from '../../pipes/format.pipes';

@Component({
  selector: 'app-show-details',
  imports: [CommonModule, RouterLink, GenreFormatPipe, RatingStatusPipe, RuntimeFormatPipe, ShowStatusPipe],
  template: `
  <div class="text-center" *ngIf="!show && !error"><div class="spinner-border"></div></div>
  <div class="alert alert-danger" *ngIf="error">{{ error }}</div>
  <div class="row g-4" *ngIf="show">
    <div class="col-md-4"><img class="img-fluid rounded" *ngIf="show.image" [src]="show.image.original" [alt]="show.name"></div>
    <div class="col-md-8">
      <h2>{{ show.name }}</h2>
      <div [innerHTML]="show.summary || 'No description available'"></div>
      <p>Language: {{ show.language || 'Unknown' }}<br>
        Genres: {{ show.genres | genreFormat }}<br>
        Rating: {{ show.rating.average ?? '-' }} ({{ show.rating.average | ratingStatus }})<br>
        Runtime: {{ show.runtime ?? show.averageRuntime | runtimeFormat }}<br>
        Premiered: {{ (show.premiered | date:'dd MMM yyyy') || 'Unknown' }}<br>
        Status: {{ show.status | showStatus }}<br>
        Official website:
        <a *ngIf="show.officialSite" [href]="show.officialSite" target="_blank" rel="noopener">{{ show.officialSite }}</a>
        <span *ngIf="!show.officialSite">Not available</span></p>
      <a class="btn btn-primary me-2" [routerLink]="['/shows', show.id, 'episodes']">View Episodes</a>
      <a class="btn btn-outline-secondary" routerLink="/shows">Back to Shows</a>
    </div>
  </div>`
})
export class ShowDetailsComponent implements OnInit {
  private service = inject(ShowService);
  private route = inject(ActivatedRoute);
  show?: Show;
  error = '';

  ngOnInit() {
    this.service.getShowById(Number(this.route.snapshot.paramMap.get('id'))).subscribe({
      next: data => this.show = data,
      error: () => this.error = 'Could not load this show.'
    });
  }
}
