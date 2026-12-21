import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Show } from '../../models/show';
import { GenreFormatPipe, RatingStatusPipe, RuntimeFormatPipe, ShowStatusPipe } from '../../pipes/format.pipes';

@Component({
  selector: 'app-show-card',
  imports: [NgIf, RouterLink, GenreFormatPipe, RatingStatusPipe, RuntimeFormatPipe, ShowStatusPipe],
  host: { class: 'd-block h-100' },
  template: `<div class="card h-100">
    <img class="card-img-top" *ngIf="show.image; else none" [src]="show.image.medium" [alt]="show.name">
    <ng-template #none><div class="bg-secondary text-white text-center py-5">No image</div></ng-template>
    <div class="card-body d-flex flex-column">
      <h5>{{ show.name }}</h5>
      <div>Language: {{ show.language || 'Unknown' }}</div>
      <div>Genres: {{ show.genres | genreFormat }}</div>
      <div>Rating: {{ show.rating.average ?? '-' }}
        <span class="badge bg-success">{{ show.rating.average | ratingStatus }}</span></div>
      <div>Runtime: {{ show.runtime ?? show.averageRuntime | runtimeFormat }}</div>
      <div class="mb-3">Status: {{ show.status | showStatus }}</div>
      <a class="btn btn-primary mt-auto" [routerLink]="['/shows', show.id]">View Details</a>
    </div></div>`
})
export class ShowCardComponent {
  @Input({ required: true }) show!: Show;
}
