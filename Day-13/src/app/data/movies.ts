import { Movie, Status } from '../models/movie';

// Posters are generated as SVG, so no image files or internet are needed.
const poster = (title: string, color: string) => 'data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="220"><rect width="400" height="220" fill="${color}"/><text x="200" y="118" fill="white" font-size="30" font-family="Arial" text-anchor="middle">${title}</text></svg>`);

function movie(id: number, name: string, color: string, language: string, genre: string,
  story: string, date: string, duration: number, price: number, discount: number,
  rating: number, seats: number, status: Status): Movie {
  return { id, name, poster: poster(name, color), language, genre,
    description: `${story} A story told with memorable characters, fine music and scenes made for the big screen.`,
    releaseDate: new Date(date), duration, price, discount, rating, seats, totalSeats: 100, status,
    showTimes: ['10:00 AM', '2:30 PM', '7:00 PM'] };
}

export const MOVIES: Movie[] = [
  movie(1, 'Sky Riders', '#1d4e89', 'Telugu', 'action adventure', 'A young pilot risks everything to save her town.', '2026-11-06', 165, 300, 20, 8.8, 45, 'Now Showing'),
  movie(2, 'The Last Letter', '#7b2d43', 'Hindi', 'romantic drama', 'A lost letter reunites two friends after twenty years.', '2026-12-04', 140, 250, 10, 7.4, 2, 'Now Showing'),
  movie(3, 'Code Red', '#8a1c1c', 'English', 'thriller', 'A programmer uncovers a plot hidden inside a game.', '2026-10-16', 128, 350, 0, 8.5, 0, 'Housefull'),
  movie(4, 'Village Kings', '#2f6b3a', 'Tamil', 'sports comedy', 'A village team prepares for the match of a lifetime.', '2026-12-11', 150, 200, 25, 8.1, 70, 'Now Showing'),
  movie(5, 'Moon Base', '#3b3470', 'English', 'science fiction', 'The first family on the Moon hears a strange signal.', '2027-01-14', 135, 400, 15, 9.0, 100, 'Coming Soon'),
  movie(6, 'Haunted Hostel', '#333333', 'Hindi', 'horror comedy', 'Five students find that their hostel has an extra guest.', '2026-09-25', 118, 180, 5, 4.2, 60, 'Now Showing'),
  movie(7, 'River Song', '#0f6e74', 'Telugu', 'musical', 'A boatman dreams of singing on a national stage.', '2027-02-12', 155, 220, 30, 7.9, 100, 'Coming Soon'),
  movie(8, 'Little Detectives', '#9a5b13', 'Malayalam', 'family mystery', 'Three children solve the case of the missing temple bell.', '2026-11-27', 122, 150, 0, 6.8, 30, 'Now Showing')
];
