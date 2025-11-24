import { Request, Response, NextFunction } from 'express';
import passport from 'passport';
import express from 'express';
const router = express.Router();

/* GET home page. */
router.get('/', function (req: Request, res: Response, next: NextFunction) {
  res.render('index', { title: 'Express' });
});

router.get('/login', passport.authenticate('github'));

router.get('/favorites', (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  res.json(req.user?.displayName);
});

router.get(
  '/auth',
  passport.authenticate('github', {
    successRedirect: '/',
    failureRedirect: '/loginFailed',
  })
);

export const indexRouter = router;
