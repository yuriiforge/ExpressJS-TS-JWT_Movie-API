import express, { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import dotenv from 'dotenv';
import * as cookieParser from 'cookie-parser';
import path from 'path';
import { indexRouter } from './routes/index';
import { movieRouter } from './routes/movie';
import { searchRouter } from './routes/search';
import session from 'express-session';
import passport, { Profile } from 'passport';
const GitHubStrategy = require('passport-github').Strategy;
import { VerifyCallback } from 'passport-oauth2';

dotenv.config();

const app = express();

app.use(helmet());

app.use(
  session({
    secret: 'I love Express!',
    resave: false,
    saveUninitialized: true,
  })
);
app.use(passport.initialize());
app.use(passport.session());
const passportConfig = require('./config');
passport.use(
  new GitHubStrategy(passportConfig, function (
    accessToken: string,
    refreshToken: string,
    profile: Profile,
    cb: VerifyCallback
  ) {
    return cb(null, profile);
  })
);
passport.serializeUser((user, cb) => {
  cb(null, user);
});
passport.deserializeUser((user: Express.User, cb) => {
  cb(null, user);
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser.default());

app.use(function (err: any, req: Request, res: Response, next: NextFunction) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use('/', indexRouter);
app.use('/movie', movieRouter);
app.use('/search', searchRouter);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
