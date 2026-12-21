import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'movieDuration' })
export class MovieDurationPipe implements PipeTransform {
  transform(minutes: number): string {
    return `${Math.floor(minutes / 60)} hrs ${minutes % 60} mins`;
  }
}
