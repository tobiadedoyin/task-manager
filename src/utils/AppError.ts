// src/utils/AppError.ts
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode = 500, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;

    // Fix prototype chain (important when extending built-ins)
    Object.setPrototypeOf(this, new.target.prototype);

    // Capture stack trace (for cleaner logs)
    Error.captureStackTrace(this);
  }
}
