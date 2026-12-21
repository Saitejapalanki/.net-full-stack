import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Episode, SearchResult, Show } from '../models/show';

@Injectable({ providedIn: 'root' })
export class ShowService {
  private http = inject(HttpClient);
  private api = 'https://api.tvmaze.com';

  getAllShows(): Observable<Show[]> {
    return this.http.get<Show[]>(`${this.api}/shows?page=0`);
  }
  getShowById(id: number): Observable<Show> {
    return this.http.get<Show>(`${this.api}/shows/${id}`);
  }
  searchShows(name: string): Observable<Show[]> {
    return this.http.get<SearchResult[]>(`${this.api}/search/shows`, { params: { q: name } })
      .pipe(map(results => results.map(r => r.show)));
  }
  getEpisodesByShowId(id: number): Observable<Episode[]> {
    return this.http.get<Episode[]>(`${this.api}/shows/${id}/episodes`);
  }
}
