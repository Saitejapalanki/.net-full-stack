import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'experience' })
export class ExperiencePipe implements PipeTransform {
  transform(p: { experienceType: string; yearsOfExperience: number | null }): string {
    return p.experienceType === 'Experienced' ? `${p.yearsOfExperience} year(s)` : 'Fresher';
  }
}
