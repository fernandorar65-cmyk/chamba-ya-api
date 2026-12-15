import { HttpException } from '@nestjs/common';
import { DomainException } from './domain/domain-exception.js';

export interface ApiError {
  statusCode: number;
  code: string;
  message: string;
  details?: string[];
  timestamp: string;
  path: string;
}

const statusByKind = {
  invalid: 400,
  not_found: 404,
  conflict: 409,
  forbidden: 403,
} as const;

const codeByStatus: Record<number, string> = {
  400: 'BAD_REQUEST',
  401: 'UNAUTHORIZED',
  403: 'FORBIDDEN',
  404: 'NOT_FOUND',
  409: 'CONFLICT',
  422: 'UNPROCESSABLE_ENTITY',
};

const INTERNAL_MESSAGE = 'Internal server error';

export function mapException(exception: unknown, path: string, now = new Date()): ApiError {
  if (exception instanceof DomainException) {
    return apiError({
      statusCode: statusByKind[exception.kind],
      code: exception.code,
      message: exception.message,
      path,
      now,
    });
  }

  if (exception instanceof HttpException) {
    return fromHttpException(exception, path, now);
  }

  return apiError({
    statusCode: 500,
    code: 'INTERNAL_ERROR',
    message: INTERNAL_MESSAGE,
    path,
    now,
  });
}

function fromHttpException(exception: HttpException, path: string, now: Date): ApiError {
  const statusCode = exception.getStatus();
  const body = exception.getResponse();

  if (typeof body === 'string') {
    return apiError({
      statusCode,
      code: codeByStatus[statusCode] ?? 'HTTP_ERROR',
      message: body,
      path,
      now,
    });
  }

  if (typeof body === 'object' && body !== null) {
    const record = body as { message?: unknown; code?: unknown };
    const details = Array.isArray(record.message)
      ? record.message.filter((item): item is string => typeof item === 'string')
      : undefined;
    const message =
      typeof record.message === 'string'
        ? record.message
        : details && details.length > 0
          ? 'Validation failed'
          : exception.message;
    const code =
      typeof record.code === 'string'
        ? record.code
        : details && details.length > 0
          ? 'VALIDATION_ERROR'
          : (codeByStatus[statusCode] ?? 'HTTP_ERROR');

    return apiError({
      statusCode,
      code,
      message,
      path,
      details,
      now,
    });
  }

  return apiError({
    statusCode,
    code: codeByStatus[statusCode] ?? 'HTTP_ERROR',
    message: exception.message,
    path,
    now,
  });
}

function apiError(input: {
  statusCode: number;
  code: string;
  message: string;
  path: string;
  details?: string[];
  now: Date;
}): ApiError {
  const error: ApiError = {
    statusCode: input.statusCode,
    code: input.code,
    message: input.message,
    timestamp: input.now.toISOString(),
    path: input.path,
  };
  if (input.details && input.details.length > 0) {
    error.details = input.details;
  }
  return error;
}
