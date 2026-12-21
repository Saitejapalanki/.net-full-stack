export type Status = 'Now Showing' | 'Coming Soon' | 'Housefull';

export interface Movie {
  id: number; name: string; poster: string; language: string; genre: string;
  description: string; releaseDate: Date; duration: number; price: number;
  discount: number; rating: number; seats: number; totalSeats: number;
  status: Status; showTimes: string[];
}
