import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Student } from '../../students';

@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="card">
      <img [src]="student.image" [alt]="student.name + ' profile photo'">
      <h2>{{ student.name }}</h2>
      <p><strong>Roll No:</strong> {{ student.rollNo }}</p>
      <p><strong>Department:</strong> {{ student.department }}</p>
      <a [routerLink]="['/students', student.id]" class="button">View Details</a>
    </article>
  `,
  styles: [`
    .card { background:white; border-radius:14px; padding:22px; text-align:center; box-shadow:0 5px 20px #20344b12; }
    img { width:105px; height:105px; border-radius:50%; object-fit:cover; }
    h2 { color:#243b55; margin:12px 0; }
    p { color:#536273; margin:8px 0; }
    .button { display:inline-block; margin-top:12px; background:#243b55; color:white; text-decoration:none; padding:10px 16px; border-radius:7px; }
    .button:hover { background:#365c83; }
  `]
})
export class StudentCardComponent {
  @Input({ required: true }) student!: Student;
}
