import express from 'express';
import cookieParser from 'cookie-parser';
import createHttpError from 'http-errors';
import customerRouter from './features/customer/customer-router';

import { StatusCodes } from 'http-status-codes';
import { globalErrorHandler } from './shared/middleware/global-error-handler';

declare module 'express-serve-static-core' {
  interface Request {
    auth: {
      sub: string;
      role: string;
      id: number | string;
      tenant: string | number;
      firstName: string;
      lastName: string;
      email: string;
    };
  }
}

const app = express();

app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
  res.json({ message: 'Hello order service' });
});

app.use('/customer', customerRouter);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((req, _res, _next) => {
  throw createHttpError(
    StatusCodes.NOT_FOUND,
    `Can't find route ${req.originalUrl} on the server global`,
  );
});

app.use(globalErrorHandler);

export default app;
