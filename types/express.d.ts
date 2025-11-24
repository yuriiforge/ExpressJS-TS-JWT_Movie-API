import * as express from 'express';

declare global {
  namespace Express {
    interface User {
      displayName: string;

      id?: string;
      username?: string;
    }

    interface Request {
      user?: User;
    }
  }
}
