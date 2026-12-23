import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../services/application.service';
import type { Project, Skill } from '../models/application.model';
import * as V from '../validators/custom.validators';

interface Field { k: string; label: string; type?: string; options?: string[]; pre?: string; msg?: string; }

@Component({ selector: 'app-job-form', imports: [ReactiveFormsModule, RouterLink, JsonPipe], templateUrl: './job-form.component.html' })
export class JobFormComponent {
  private fb = inject(FormBuilder).nonNullable;
  private service = inject(ApplicationService);
  private req = Validators.required;
  readonly year = new Date().getFullYear();
  readonly today = new Date().toLocaleDateString('en-CA');
  readonly levels = ['Beginner', 'Intermediate', 'Advanced'];
  savedId = 0;
  invalidSubmit = false;
  raw = '';

  form = this.fb.group({
    personalInformation: this.fb.group({
      fullName: ['', [this.req, Validators.minLength(3), Validators.maxLength(50), V.nameValidator]],
      email: ['', [this.req, Validators.email, V.emailDomainValidator(['gmail.com', 'outlook.com', 'yahoo.com'])]],
      phone: ['', [this.req, Validators.pattern(/^\d{10}$/)]],
      dob: ['', [this.req, V.minimumAgeValidator(18)]],
      gender: ['', this.req],
      address: ['', [this.req, Validators.minLength(10)]],
      city: ['', this.req],
      pinCode: ['', [this.req, Validators.pattern(/^\d{6}$/)]]
    }),
    educationalInformation: this.fb.group({
      qualification: ['', this.req],
      specialization: ['', this.req],
      college: ['', this.req],
      graduationYear: this.fb.control<number | null>(null, [this.req, Validators.min(1950), Validators.max(this.year)]),
      percentage: this.fb.control<number | null>(null, [this.req, Validators.min(0), Validators.max(100)])
    }),
    professionalInformation: this.fb.group({
      jobRole: ['', this.req],
      experienceType: ['', this.req],
      yearsOfExperience: this.fb.control<number | null>(null),
      previousCompany: [''],
      expectedSalary: this.fb.control<number | null>(null, [this.req, Validators.min(15000)]),
      preferredLocation: ['', this.req],
      noticePeriod: ['']
    }),
    accountInformation: this.fb.group({
      username: ['', [this.req, Validators.minLength(5), V.usernameValidator]],
      password: ['', [this.req, V.passwordStrengthValidator]],
      confirmPassword: ['', this.req],
      terms: [false, Validators.requiredTrue]
    }, { validators: V.passwordMatchValidator }),
    skills: this.fb.array([this.newSkill()], V.uniqueSkillsValidator),
    projects: this.fb.array<ReturnType<JobFormComponent['newProject']>>([])
  });

  readonly sections: { key: string; title: string; fields: Field[] }[] = [
    { key: 'personalInformation', title: 'Personal information', fields: [
      { k: 'fullName', label: 'Full name' }, { k: 'email', label: 'Email', type: 'email' },
      { k: 'phone', label: 'Phone number', pre: '+91', msg: 'Enter exactly 10 digits.' },
      { k: 'dob', label: 'Date of birth', type: 'date' },
      { k: 'gender', label: 'Gender', type: 'radio', options: ['Female', 'Male', 'Other'] },
      { k: 'address', label: 'Address', type: 'textarea' }, { k: 'city', label: 'City' },
      { k: 'pinCode', label: 'PIN code', msg: 'Enter exactly 6 digits.' }] },
    { key: 'educationalInformation', title: 'Educational information', fields: [
      { k: 'qualification', label: 'Qualification', type: 'select', options: ['B.Tech', 'B.E', 'B.Sc', 'BCA', 'MCA', 'M.Tech', 'MBA'] },
      { k: 'specialization', label: 'Specialization' }, { k: 'college', label: 'College name' },
      { k: 'graduationYear', label: 'Graduation year', type: 'number' },
      { k: 'percentage', label: 'Percentage', type: 'number', pre: '%' }] },
    { key: 'professionalInformation', title: 'Professional information', fields: [
      { k: 'jobRole', label: 'Job role', type: 'select', options: ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Software Tester', 'Data Analyst', 'UI/UX Designer'] },
      { k: 'experienceType', label: 'Experience type', type: 'radio', options: ['Fresher', 'Experienced'] },
      { k: 'yearsOfExperience', label: 'Years of experience', type: 'number' },
      { k: 'previousCompany', label: 'Previous company' },
      { k: 'expectedSalary', label: 'Expected salary', type: 'number', pre: '₹' },
      { k: 'preferredLocation', label: 'Preferred location' },
      { k: 'noticePeriod', label: 'Notice period', type: 'select', options: ['Immediate', '15 days', '30 days', '60 days', '90 days'] }] },
    { key: 'accountInformation', title: 'Account information', fields: [
      { k: 'username', label: 'Username' }, { k: 'password', label: 'Password', type: 'password' },
      { k: 'confirmPassword', label: 'Confirm password', type: 'password' },
      { k: 'terms', label: 'I accept the terms and conditions', type: 'checkbox' }] }
  ];

  constructor() {
    const type = this.form.controls.professionalInformation.controls.experienceType;
    type.valueChanges.pipe(takeUntilDestroyed()).subscribe(v => this.applyExperienceRules(v));
    this.applyExperienceRules(type.value);
  }

  get skills() { return this.form.controls.skills; }
  get projects() { return this.form.controls.projects; }

  private applyExperienceRules(type: string) {
    const { yearsOfExperience, previousCompany, noticePeriod } = this.form.controls.professionalInformation.controls;
    const rules = [
      { c: yearsOfExperience, v: [this.req, Validators.min(0.1), Validators.max(50)] },
      { c: previousCompany, v: [this.req] },
      { c: noticePeriod, v: [this.req] }
    ];
    for (const { c, v } of rules) {
      const control: AbstractControl = c;
      if (type === 'Experienced') { control.enable(); control.setValidators(v); }
      else { control.reset(); control.clearValidators(); control.disable(); }
      control.updateValueAndValidity();
    }
  }

  newSkill() {
    return new FormGroup({
      name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/.*\S.*/)] }),
      level: new FormControl('', { nonNullable: true, validators: Validators.required })
    });
  }
  newProject() {
    return this.fb.group({
      title: ['', this.req],
      technologies: ['', this.req],
      description: ['', [this.req, Validators.minLength(20)]],
      githubUrl: ['', Validators.pattern(/^https:\/\/(www\.)?github\.com\/[\w.-]+\/[\w.-]+\/?$/)]
    });
  }
  addSkill() { if (this.skills.length < 10) this.skills.push(this.newSkill()); }
  removeSkill(i: number) { if (this.skills.length > 1) this.skills.removeAt(i); }
  addProject() { this.projects.push(this.newProject()); }
  removeProject(i: number) { this.projects.removeAt(i); }

  ctl(group: string, key: string) { return this.form.get([group, key]) as FormControl; }
  private shown(c: AbstractControl) { return c.touched || c.dirty; }
  bad(c: AbstractControl, key = '') {
    const mismatch = key === 'confirmPassword' && this.form.controls.accountInformation.hasError('passwordMismatch');
    return this.shown(c) && (c.invalid || mismatch);
  }
  cls(c: AbstractControl, key = '') {
    return { 'is-invalid': this.bad(c, key), 'is-valid': c.valid && this.shown(c) && !this.bad(c, key) };
  }
  messages(c: AbstractControl, label: string, key = '', custom = ''): string[] {
    if (!this.bad(c, key)) return [];
    const text: Record<string, (e: any) => string> = {
      required: () => key === 'terms' ? 'You must accept the terms.' : `${label} is required.`,
      email: () => 'Enter a valid email address.',
      minlength: e => `${label} needs at least ${e.requiredLength} characters.`,
      maxlength: e => `${label} allows at most ${e.requiredLength} characters.`,
      min: e => key === 'yearsOfExperience' ? 'Experience must be greater than zero.' : `Minimum value is ${e.min}.`,
      max: e => `Maximum value is ${e.max}.`,
      pattern: () => custom || (key === 'githubUrl' ? 'Use a link like https://github.com/user/repo' : `Enter a valid ${label.toLowerCase()}.`),
      name: () => 'Name must contain only alphabetic characters and spaces.',
      emailDomain: () => 'Please enter an email with an allowed domain.',
      minimumAge: () => 'Applicant must be at least 18 years old.',
      username: () => 'Start with a letter; use only letters, numbers and underscores.',
      short: () => 'Password needs at least 6 characters.',
      uppercase: () => 'Add an uppercase letter.',
      lowercase: () => 'Add a lowercase letter.',
      number: () => 'Add a number.',
      special: () => 'Add a special character.',
      whitespace: () => 'Remove spaces.'
    };
    const list = Object.entries(c.errors ?? {}).map(([k, e]) => text[k]?.(e) ?? 'Invalid value.');
    if (key === 'confirmPassword' && this.form.controls.accountInformation.hasError('passwordMismatch'))
      list.push('Password and Confirm Password do not match.');
    return list;
  }

  private resize(skills: number, projects: number) {
    while (this.skills.length < skills) this.skills.push(this.newSkill());
    while (this.skills.length > skills) this.skills.removeAt(this.skills.length - 1);
    while (this.projects.length < projects) this.addProject();
    while (this.projects.length > projects) this.removeProject(this.projects.length - 1);
  }
  loadSample() {
    const skills: Skill[] = [{ name: 'Angular', level: 'Intermediate' }, { name: 'TypeScript', level: 'Advanced' }];
    const projects: Project[] = [{ title: 'Task Tracker', technologies: 'Angular, Bootstrap', description: 'A small app to plan and track daily tasks.', githubUrl: 'https://github.com/example/task-tracker' }];
    this.resize(skills.length, projects.length);
    this.form.setValue({
      personalInformation: { fullName: 'Asha Kumar', email: 'asha.kumar@gmail.com', phone: '9876543210', dob: '2000-05-15', gender: 'Female', address: '12 Sample Street, Main Road', city: 'Vijayawada', pinCode: '520001' },
      educationalInformation: { qualification: 'B.Tech', specialization: 'Computer Science', college: 'Sample Engineering College', graduationYear: 2022, percentage: 82 },
      professionalInformation: { jobRole: 'Frontend Developer', experienceType: 'Experienced', yearsOfExperience: 2, previousCompany: 'Sample Soft', expectedSalary: 45000, preferredLocation: 'Hyderabad', noticePeriod: '30 days' },
      accountInformation: { username: 'asha_01', password: 'Job@123', confirmPassword: 'Job@123', terms: true },
      skills, projects
    });
  }
  patchPersonal() { this.form.patchValue({ personalInformation: { fullName: 'Ravi Teja', city: 'Guntur' } }); }
  resetForm() { this.resize(1, 0); this.form.reset(); this.raw = ''; this.invalidSubmit = false; }
  private safe<T extends { accountInformation: object }>(v: T) { return { ...v, accountInformation: { ...v.accountInformation, password: undefined, confirmPassword: undefined } }; }
  showRaw() { this.raw = JSON.stringify(this.safe(this.form.getRawValue()), null, 2); }
  get liveValue() { return this.safe(this.form.value as { accountInformation: object }); }
  check() { this.form.markAllAsTouched(); this.invalidSubmit = this.form.invalid; }

  submit() {
    this.savedId = 0;
    if (this.form.invalid) { this.check(); return; }
    this.savedId = this.service.addApplication(this.form.getRawValue());
    this.resetForm();
    window.scrollTo({ top: 0 });
  }
}
