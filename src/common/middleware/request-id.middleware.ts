import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';

export interface RequestWithId extends Request {
  requestId: string;
}

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: RequestWithId, res: Response, next: NextFunction): void {
    const incomingId = req.headers['x-request-id'] as string | undefined;
    req.requestId = incomingId ?? uuidv4();
    res.setHeader('X-Request-Id', req.requestId);
    next();
  }
}
