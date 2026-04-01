export class SWError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SWError';
  }
}

export class SWNotFoundError extends SWError {
  constructor(resource: string, id: number | string) {
    super(`${resource} with id "${id}" not found`);
    this.name = 'SWNotFoundError';
  }
}

export class SWNetworkError extends SWError {
  constructor(message: string) {
    super(`Network error: ${message}`);
    this.name = 'SWNetworkError';
  }
}

export class SWApiError extends SWError {
  public readonly statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.name = 'SWApiError';
    this.statusCode = statusCode;
  }
}
