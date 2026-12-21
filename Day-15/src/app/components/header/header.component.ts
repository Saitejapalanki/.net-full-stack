import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { HOSPITAL_NAME } from '../../models/appointment';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `<nav class="navbar navbar-expand navbar-dark bg-primary"><div class="container flex-wrap">
    <span class="navbar-brand">{{ name }}</span>
    <div class="navbar-nav">
      <a class="nav-link" routerLink="/home" routerLinkActive="active">Home</a>
      <a class="nav-link" routerLink="/appointments" routerLinkActive="active">Appointments</a>
    </div></div></nav>`
})
export class HeaderComponent { name = HOSPITAL_NAME; }
