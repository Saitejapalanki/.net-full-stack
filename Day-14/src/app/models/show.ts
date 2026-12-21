export interface Image { medium: string; original: string; }

export interface Show {
  id: number; name: string; language: string | null; genres: string[];
  status: string; runtime: number | null; averageRuntime: number | null;
  premiered: string | null; officialSite: string | null;
  rating: { average: number | null }; image: Image | null; summary: string | null;
}

export interface SearchResult { score: number; show: Show; }

export interface Episode {
  id: number; name: string; season: number; number: number | null;
  runtime: number | null; airdate: string | null;
  image: Image | null; summary: string | null;
}
