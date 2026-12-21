import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `<div class="text-center py-5">
    <h1>Welcome to TV Series Explorer</h1>
    <p class="lead">Search TV shows, check their ratings and browse every episode.</p>
    <a class="btn btn-primary btn-lg" routerLink="/shows">Explore TV Shows</a></div>`
})
export class HomeComponent {}
