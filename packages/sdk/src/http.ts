import { SWNetworkError, SWNotFoundError, SWApiError } from './errors';

export interface HttpClientOptions {
  baseUrl: string;
  apiKey?: string;
  timeout?: number;
}

export interface RequestOptions {
  params?: Record<string, unknown>;
}

export interface HttpClient {
  get<T>(path: string, options?: RequestOptions): Promise<T>;
}

export function createHttpClient(options: HttpClientOptions): HttpClient {
  const { baseUrl, apiKey, timeout = 10000 } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(apiKey ? { 'X-API-Key': apiKey } : {}),
  };

  return {
    async get<T>(path: string, reqOptions?: RequestOptions): Promise<T> {
      const url = new URL(path, baseUrl.endsWith('/') ? baseUrl : baseUrl + '/');

      if (reqOptions?.params) {
        for (const [key, value] of Object.entries(reqOptions.params)) {
          if (value !== undefined && value !== null) {
            url.searchParams.set(key, String(value));
          }
        }
      }

      let response: Response;
      try {
        response = await fetch(url.toString(), {
          headers,
          signal: AbortSignal.timeout(timeout),
        });
      } catch (err) {
        throw new SWNetworkError(err instanceof Error ? err.message : String(err));
      }

      if (!response.ok) {
        if (response.status === 404) {
          throw new SWNotFoundError('Resource', path);
        }
        const body = await response.json().catch(() => ({})) as { message?: string };
        throw new SWApiError(body?.message ?? response.statusText, response.status);
      }

      return response.json() as Promise<T>;
    },
  };
}
