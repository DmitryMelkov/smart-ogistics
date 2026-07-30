import { API_BASE_URL } from '@shared/config';
import type { ApiProblemDetail, ApiValidationProblem } from '@shared/api/types/auctions';

export class ApiError extends Error {
  status: number;
  body: unknown;

  constructor(message: string, status: number, body: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

const readBody = async (response: Response): Promise<unknown> => {
  const text = await response.text();
  if (!text) {
    return null;
  }
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
};

const messageFromBody = (body: unknown, fallback: string) => {
  if (body && typeof body === 'object') {
    const problem = body as ApiProblemDetail & ApiValidationProblem;
    if (typeof problem.detail === 'string' && problem.detail.length > 0) {
      return problem.detail;
    }
    if (typeof problem.title === 'string' && problem.title.length > 0) {
      return problem.title;
    }
  }
  return fallback;
};

export const apiRequest = async <T>(
  path: string,
  init?: RequestInit & { json?: unknown },
): Promise<T> => {
  const headers = new Headers(init?.headers);
  if (init?.json !== undefined) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
    body: init?.json !== undefined ? JSON.stringify(init.json) : init?.body,
  });

  const body = await readBody(response);

  if (!response.ok) {
    throw new ApiError(messageFromBody(body, response.statusText), response.status, body);
  }

  return body as T;
};
