import express, { Request, Response, NextFunction } from 'express';
import fetch from 'node-fetch';
import { TMDB } from '../config/tmdb';
import { MovieSearchResult } from '../types/movie-details';
import { PersonSearchResult } from '../types/person';

export interface TMDBListResponse<T> {
  page: number;
  results: T[];
  total_results: number;
  total_pages: number;
}

const router = express.Router();

/* GET home page. */
router.get('/', (req: Request, res: Response) => {
  res.render('index', { title: 'Express' });
});

interface SearchRequestBody {
  movieSearch: string;
  cat: string;
}

router.post(
  '/search',
  async (
    req: Request<{}, {}, SearchRequestBody>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const userSearchTerm = encodeURIComponent(req.body.movieSearch);
      const cat = req.body.cat as 'movie' | 'person';

      const url = `${TMDB.API_BASE_URL}/search/${cat}?query=${userSearchTerm}&api_key=${TMDB.API_KEY}`;

      const response = await fetch(url);
      const json = await response.json(); // <-- Only once

      if (cat === 'movie') {
        const typed: TMDBListResponse<MovieSearchResult> =
          json as TMDBListResponse<MovieSearchResult>;
        res.render('index', { parsedData: typed.results });
        return;
      }

      if (cat === 'person') {
        const typed: TMDBListResponse<PersonSearchResult> =
          json as TMDBListResponse<PersonSearchResult>;
        const knownFor = typed.results[0]?.known_for ?? [];
        res.render('index', { parsedData: knownFor });
        return;
      }

      // Fallback (if cat is neither movie/person)
      res.render('index', { parsedData: [] });
    } catch (err) {
      next(err);
    }
  }
);

export const searchRouter = router;
