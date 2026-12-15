export const domainExceptionKinds = ['invalid', 'not_found', 'conflict', 'forbidden'] as const;

export type DomainExceptionKind = (typeof domainExceptionKinds)[number];

export class DomainException extends Error {
  constructor(
    readonly code: string,
    message: string,
    readonly kind: DomainExceptionKind = 'invalid',
  ) {
    super(message);
    this.name = new.target.name;
  }
}

export class DomainError extends DomainException {
  constructor(message: string) {
    super('DOMAIN_ERROR', message, 'invalid');
  }
}
