import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `<nav class="navbar navbar-expand navbar-dark bg-dark"><div class="container flex-wrap">
    <a class="navbar-brand" routerLink="/home">TV Series Explorer</a>
    <div class="navbar-nav">
      <a class="nav-link" routerLink="/home" routerLinkActive="active">Home</a>
      <a class="nav-link" routerLink="/shows" routerLinkActive="active">TV Shows</a>
    </div></div></nav>`
})
export class HeaderComponent {}
