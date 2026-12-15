import { DomainError } from './domain/domain-exception.js';

export function requiredText(value: string, field: string, maxLength: number): string {
  const normalized = value.trim();
  if (normalized.length === 0) {
    throw new DomainError(`${field} is required`);
  }
  if (normalized.length > maxLength) {
    throw new DomainError(`${field} exceeds ${maxLength} characters`);
  }
  return normalized;
}

export function optionalText(
  value: string | null | undefined,
  field: string,
  maxLength: number,
): string | null {
  if (value == null) {
    return null;
  }
  const normalized = value.trim();
  if (normalized.length === 0) {
    return null;
  }
  if (normalized.length > maxLength) {
    throw new DomainError(`${field} exceeds ${maxLength} characters`);
  }
  return normalized;
}

export function optionalLongText(value: string | null | undefined): string | null {
  if (value == null) {
    return null;
  }
  const normalized = value.trim();
  return normalized.length === 0 ? null : normalized;
}

export function requiredId(value: string, field: string): string {
  const normalized = value.trim();
  if (normalized.length === 0) {
    throw new DomainError(`${field} is required`);
  }
  return normalized;
}

export function optionalDecimal(
  value: string | null | undefined,
  field: string,
  precision: 3 | 10,
): string | null {
  if (value == null || value.trim() === '') {
    return null;
  }
  const normalized = value.trim();
  const pattern =
    precision === 10
      ? /^(?:0|[1-9]\d{0,7})(?:\.\d{1,2})?$/
      : /^(?:0|[1-9]\d?)(?:\.\d{1,2})?$/;
  if (!pattern.test(normalized)) {
    throw new DomainError(`${field} must be a non-negative decimal(${precision},2)`);
  }
  return normalized;
}

export function nonNegativeInt(value: number, field: string): number {
  if (!Number.isInteger(value) || value < 0) {
    throw new DomainError(`${field} must be a non-negative integer`);
  }
  return value;
}

export function positiveInt(value: number, field: string): number {
  if (!Number.isInteger(value) || value < 1) {
    throw new DomainError(`${field} must be a positive integer`);
  }
  return value;
}

export function optionalNonNegativeInt(
  value: number | null | undefined,
  field: string,
): number | null {
  if (value == null) {
    return null;
  }
  return nonNegativeInt(value, field);
}

export function optionalInt(value: number | null | undefined, field: string): number | null {
  if (value == null) {
    return null;
  }
  if (!Number.isInteger(value)) {
    throw new DomainError(`${field} must be an integer`);
  }
  return value;
}
