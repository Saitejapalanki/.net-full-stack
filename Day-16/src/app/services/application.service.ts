import { Injectable } from '@angular/core';
import type { Application, StoredApplication } from '../models/application.model';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private applications: StoredApplication[] = [];
  private nextId = 1;

  addApplication(application: Application): number {
    // Copy only safe account fields, so passwords are never stored.
    const { username, terms } = application.accountInformation;
    const id = this.nextId++;
    this.applications.push({ ...structuredClone(application), accountInformation: { username, terms }, id });
    return id;
  }
  getAllApplications() { return [...this.applications]; }
  getApplicationById(id: number) { return this.applications.find(a => a.id === id); }
  deleteApplication(id: number) { this.applications = this.applications.filter(a => a.id !== id); }
}
