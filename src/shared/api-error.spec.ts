import { BadRequestException, NotFoundException } from '@nestjs/common';
import { mapException } from './api-error.js';
import { DomainError, DomainException } from './domain/domain-exception.js';

const now = new Date('2026-12-15T22:00:00.000Z');

describe('mapException', () => {
  it('maps a domain error to 400', () => {
    const body = mapException(new DomainError('phone is required'), '/users', now);

    expect(body).toEqual({
      statusCode: 400,
      code: 'DOMAIN_ERROR',
      message: 'phone is required',
      timestamp: now.toISOString(),
      path: '/users',
    });
  });

  it('maps a not-found domain exception to 404', () => {
    const body = mapException(new DomainException('USER_NOT_FOUND', 'User was not found', 'not_found'), '/users/1', now);

    expect(body.statusCode).toBe(404);
    expect(body.code).toBe('USER_NOT_FOUND');
    expect(body.message).toBe('User was not found');
  });

  it('maps validation failures to details', () => {
    const body = mapException(new BadRequestException(['phone must be a string']), '/users', now);

    expect(body.statusCode).toBe(400);
    expect(body.code).toBe('VALIDATION_ERROR');
    expect(body.message).toBe('Validation failed');
    expect(body.details).toEqual(['phone must be a string']);
  });

  it('maps an http exception message', () => {
    const body = mapException(new NotFoundException('Route was not found'), '/missing', now);

    expect(body.statusCode).toBe(404);
    expect(body.code).toBe('NOT_FOUND');
    expect(body.message).toBe('Route was not found');
  });

  it('hides unexpected errors', () => {
    const body = mapException(new Error('password=secret'), '/users', now);

    expect(body.statusCode).toBe(500);
    expect(body.code).toBe('INTERNAL_ERROR');
    expect(body.message).toBe('Internal server error');
    expect(JSON.stringify(body)).not.toContain('secret');
  });
});
