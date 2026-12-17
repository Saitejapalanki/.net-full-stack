import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Student, students } from '../../students';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (student; as currentStudent) {
      <section class="details">
        <img [src]="currentStudent.image" [alt]="currentStudent.name + ' profile photo'">
        <h1>{{ currentStudent.name }}</h1>
        <p><strong>Student ID:</strong> {{ currentStudent.id }}</p>
        <p><strong>Roll Number:</strong> {{ currentStudent.rollNo }}</p>
        <p><strong>Department:</strong> {{ currentStudent.department }}</p>
        <p><strong>Year:</strong> {{ currentStudent.year }}</p>
        <p><strong>Email:</strong> {{ currentStudent.email }}</p>
        <a routerLink="/students" class="button">Back to Students</a>
      </section>
    } @else {
      <section class="details"><h1>Student Not Found</h1><a routerLink="/students">Back to Students</a></section>
    }
  `,
  styles: [`
    .details { max-width:520px; margin:20px auto; padding:35px; text-align:center; background:white; border-radius:16px; box-shadow:0 8px 30px #20344b12; }
    img { width:130px; height:130px; object-fit:cover; border-radius:50%; }
    h1 { color:#243b55; }
    p { color:#536273; line-height:1.5; }
    .button { display:inline-block; margin-top:18px; padding:11px 18px; border-radius:8px; background:#243b55; color:white; text-decoration:none; }
  `]
})
export class StudentDetailsComponent implements OnInit, OnDestroy {
  student?: Student;
  private routeSubscription?: Subscription;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.student = students.find(item => item.id === id);
    });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
  }
}
