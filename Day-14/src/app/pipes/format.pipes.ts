import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'ratingStatus' })
export class RatingStatusPipe implements PipeTransform {
  transform(r: number | null | undefined): string {
    if (r == null) return 'Not Rated';
    return r >= 9 ? 'Outstanding' : r >= 8 ? 'Excellent' : r >= 6 ? 'Good' : 'Average';
  }
}

@Pipe({ name: 'runtimeFormat' })
export class RuntimeFormatPipe implements PipeTransform {
  transform(min: number | null | undefined): string {
    if (!min) return 'Not available';
    const h = Math.floor(min / 60), m = min % 60;
    const hours = h ? `${h} ${h === 1 ? 'hr' : 'hrs'}` : '';
    return `${hours} ${m ? m + ' mins' : ''}`.trim();
  }
}

@Pipe({ name: 'genreFormat' })
export class GenreFormatPipe implements PipeTransform {
  transform(genres: string[] | null | undefined): string {
    return genres?.length ? genres.join(' | ') : 'Not specified';
  }
}

@Pipe({ name: 'shortDescription' })
export class ShortDescriptionPipe implements PipeTransform {
  transform(html: string | null | undefined, max = 100): string {
    if (!html) return 'No description available';
    const text = new DOMParser().parseFromString(html, 'text/html').body.textContent ?? '';
    return text.length > max ? text.slice(0, max).trim() + '...' : text;
  }
}

@Pipe({ name: 'showStatus' })
export class ShowStatusPipe implements PipeTransform {
  private labels: Record<string, string> = {
    'Running': 'Currently Airing', 'Ended': 'Series Completed',
    'To Be Determined': 'Status Pending', 'In Development': 'Under Development'
  };
  transform(status: string): string {
    return this.labels[status] ?? status;
  }
}
