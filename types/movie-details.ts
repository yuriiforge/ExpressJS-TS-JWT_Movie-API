export interface MovieDetails {
  adult: boolean;
  backdrop_path: string | null;

  belongs_to_collection: {
    id: number;
    name: string;
    poster_path: string | null;
    backdrop_path: string | null;
  } | null;

  budget: number;

  genres: {
    id: number;
    name: string;
  }[];

  homepage: string | null;
  id: number;
  imdb_id: string | null;

  original_language: string;
  original_title: string;

  overview: string;
  popularity: number;
  poster_path: string | null;

  production_companies: {
    id: number;
    logo_path: string | null;
    name: string;
    origin_country: string;
  }[];

  production_countries: {
    iso_3166_1: string;
    name: string;
  }[];

  release_date: string;
  revenue: number;
  runtime: number | null;

  spoken_languages: {
    iso_639_1: string;
    name: string;
  }[];

  status: string;
  tagline: string | null;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface MovieSearchResult {
  vote_count: number;
  id: number;
  video: boolean;
  vote_average: number;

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

  // Your custom flag (not part of TMDB)
  most_popular?: boolean;
}
