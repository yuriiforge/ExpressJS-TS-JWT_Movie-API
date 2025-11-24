import { Request, Response, NextFunction } from 'express';

import express from 'express';
const movieDetails = require('../data/movieDetails.js');
const router = express.Router();

const MAX_ITEMS_PER_PAGE = 20;

const movies = require('../data/movies');

/* GET home page. */
router.get('/', function (req: Request, res: Response, next: NextFunction) {
  res.render('index', { title: 'Movies' });
});

router.get('/top_rated', (req, res, next) => {
  let page = parseInt(req.query.page as string);
  if (!page) {
    page = 0;
  }

  const results = movieDetails.sort(
    (a: any, b: any) => b.vote_average - a.vote_average
  );

  const indexToStart = (page - 1) * 20;

  res.json(results.slice(indexToStart, indexToStart + 20));
});

router.get('/:movieId', (req, res, next) => {
  const movieId = req.params.movieId;
  const results = movieDetails.find(
    (movie: any) => movie.id === parseInt(movieId)
  );
  if (!results) {
    res.json({
      msg: 'Movie ID is not found',
      production_companies: [],
    });
  } else {
    res.json(results);
  }
});

router.post('/:movieId/rating', (req, res, next) => {
  const movieId = req.params.movieId;
});

router.get('/most_popular', (req, res, next) => {
  let page = parseInt(req.query.page as string);

  if (isNaN(page) || page < 1) {
    page = 1;
  }

  let results = movies.filter((movie: any) => {
    return movie.most_popular;
  });
  const indexToStart = (page - 1) * MAX_ITEMS_PER_PAGE;
  const indexToFinish = indexToStart - (MAX_ITEMS_PER_PAGE - 1);

  results = results.slice(indexToStart, indexToFinish);
  res.json({ page, results });
});

export const movieRouter = router;
