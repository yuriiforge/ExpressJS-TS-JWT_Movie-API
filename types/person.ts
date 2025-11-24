export interface KnownForMovie {
  vote_average: number;
  vote_count: number;
  id: number;
  video: boolean;

  media_type: 'movie'; // TMDB always returns "movie" for known_for here

  title: string;
  popularity: number;
  poster_path: string | null;

  original_language: string;
  original_title: string;

  genre_ids: number[];

  backdrop_path: string | null;
  adult: boolean;

  overview: string;
  release_date: string;
}

export interface PersonSearchResult {
  popularity: number;
  id: number;
  profile_path: string | null;
  name: string;

  known_for: KnownForMovie[];

  adult: boolean;
}
