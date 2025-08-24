/**
 * Base exception for API errors
 */
export class ApiException extends Error {
  public cause?: Error;

  constructor(message: string, cause?: Error) {
    super(message);
    this.name = 'ApiException';
    this.cause = cause;
  }

  toString(): string {
    if (this.cause) {
      return `${this.message} (caused by: ${this.cause})`;
    }
    return this.message;
  }
}

/**
 * Exception raised for authentication errors
 */
export class AuthenticationException extends ApiException {
  constructor(message: string, cause?: Error) {
    super(message, cause);
    this.name = 'AuthenticationException';
  }
}

/**
 * Exception raised for configuration errors
 */
export class ConfigurationException extends ApiException {
  constructor(message: string, cause?: Error) {
    super(message, cause);
    this.name = 'ConfigurationException';
  }
}

/**
 * Exception raised for HTTP request errors
 */
export class RequestException extends ApiException {
  public statusCode?: number;
  public responseBody?: string;

  constructor(
    message: string,
    statusCode?: number,
    responseBody?: string,
    cause?: Error,
  ) {
    super(message, cause);
    this.name = 'RequestException';
    this.statusCode = statusCode;
    this.responseBody = responseBody;
  }

  toString(): string {
    if (this.statusCode) {
      return `${this.message} (Status: ${this.statusCode})`;
    }
    return this.message;
  }
}
