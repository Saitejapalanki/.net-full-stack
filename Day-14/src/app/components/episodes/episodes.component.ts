import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Episode } from '../../models/show';
import { ShowService } from '../../services/show.service';
import { RuntimeFormatPipe, ShortDescriptionPipe } from '../../pipes/format.pipes';

@Component({
  selector: 'app-episodes',
  imports: [CommonModule, FormsModule, RouterLink, RuntimeFormatPipe, ShortDescriptionPipe],
  template: `
  <a class="btn btn-outline-secondary mb-3" [routerLink]="['/shows', id]">Back to Show Details</a>
  <div class="text-center" *ngIf="loading"><div class="spinner-border"></div></div>
  <div class="alert alert-danger" *ngIf="error">{{ error }}</div>
  <select class="form-select w-auto mb-3" *ngIf="episodes.length" [(ngModel)]="season">
    <option [ngValue]="0">All seasons</option>
    <option *ngFor="let s of seasons" [ngValue]="s">Season {{ s }}</option></select>
  <div class="alert alert-warning" *ngIf="!loading && !error && !episodes.length">No Episodes Found</div>
  <div class="row row-cols-1 row-cols-md-3 g-4">
    <div class="col" *ngFor="let e of filtered"><div class="card h-100">
      <img class="card-img-top" *ngIf="e.image" [src]="e.image.medium" [alt]="e.name">
      <div class="card-body">
        <h5>{{ e.name }}</h5>
        <span class="badge bg-primary">Season {{ e.season }}, Episode {{ e.number ?? 'Special' }}</span>
        <div>Runtime: {{ e.runtime | runtimeFormat }}</div>
        <div>Air date: {{ (e.airdate | date:'dd-MM-yyyy') || 'Unknown' }}</div>
        <p class="mt-2">{{ e.summary | shortDescription:120 }}</p>
      </div></div></div>
  </div>`
})
export class EpisodesComponent implements OnInit {
  private service = inject(ShowService);
  id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));
  episodes: Episode[] = [];
  season = 0;
  loading = true;
  error = '';

  ngOnInit() {
    this.service.getEpisodesByShowId(this.id).subscribe({
      next: data => { this.episodes = data; this.loading = false; },
      error: () => { this.error = 'Could not load episodes.'; this.loading = false; }
    });
  }
  get seasons() { return [...new Set(this.episodes.map(e => e.season))]; }
  get filtered() { return this.episodes.filter(e => !this.season || e.season === this.season); }
}
