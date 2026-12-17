import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Student, students } from '../../students';
import { StudentCardComponent } from '../student-card/student-card.component';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [StudentCardComponent, RouterLink],
  template: `
    <h1 class="heading">Our Students</h1>
    <p class="intro">Choose a department to filter the student list.</p>
    <div class="filters">
      <a routerLink="/students" [class.selected]="!selectedDepartment">All</a>
      <a routerLink="/students" [queryParams]="{department:'CSE'}" [class.selected]="selectedDepartment === 'CSE'">CSE</a>
      <a routerLink="/students" [queryParams]="{department:'ECE'}" [class.selected]="selectedDepartment === 'ECE'">ECE</a>
      <a routerLink="/students" [queryParams]="{department:'IT'}" [class.selected]="selectedDepartment === 'IT'">IT</a>
    </div>
    <div class="grid">
      @for (student of filteredStudents; track student.id) {
        <app-student-card [student]="student"></app-student-card>
      } @empty {
        <p class="empty">No students found for this department.</p>
      }
    </div>
  `,
  styles: [`
    .heading { text-align:center; color:#243b55; margin-bottom:6px; }
    .intro { text-align:center; color:#647487; }
    .filters { display:flex; justify-content:center; flex-wrap:wrap; gap:10px; margin:24px 0; }
    .filters a { padding:10px 20px; background:#e2eaf3; color:#243b55; text-decoration:none; border-radius:8px; }
    .filters a.selected, .filters a:hover { background:#243b55; color:white; }
    .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:20px; }
    .empty { grid-column:1/-1; text-align:center; padding:30px; }
  `]
})
export class StudentsComponent implements OnInit, OnDestroy {
  allStudents: Student[] = students;
  filteredStudents: Student[] = students;
  selectedDepartment = '';
  private querySubscription?: Subscription;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.querySubscription = this.route.queryParamMap.subscribe(params => {
      this.selectedDepartment = params.get('department') ?? '';
      this.filteredStudents = this.selectedDepartment
        ? this.allStudents.filter(student => student.department === this.selectedDepartment)
        : this.allStudents;
    });
  }

  ngOnDestroy(): void {
    this.querySubscription?.unsubscribe();
  }
}
