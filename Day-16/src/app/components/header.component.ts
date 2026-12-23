import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({ selector: 'app-header', imports: [RouterLink, RouterLinkActive], template: `
<nav class="navbar navbar-expand-md navbar-dark bg-primary">
  <div class="container">
    <a class="navbar-brand" routerLink="/home">Job Application Portal</a>
    <button class="navbar-toggler" type="button" aria-label="Menu" (click)="open = !open"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" [class.show]="open">
      <div class="navbar-nav ms-auto" (click)="open = false">
        <a class="nav-link" routerLink="/home" routerLinkActive="active">Home</a>
        <a class="nav-link" routerLink="/apply" routerLinkActive="active">Apply Now</a>
        <a class="nav-link" routerLink="/applications" routerLinkActive="active">Applications</a>
      </div>
    </div>
  </div>
</nav>` })
export class HeaderComponent { open = false; }
