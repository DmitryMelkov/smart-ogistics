import { describe, expect, it } from 'vitest';

import { API_BASE_URL, APP_NAME } from '@shared/config';

describe('shared/config', () => {
  it('exposes app name and OpenAPI base path', () => {
    expect(APP_NAME).toBe('Smart Logistics');
    expect(API_BASE_URL).toBe('/api/v1');
  });
});
