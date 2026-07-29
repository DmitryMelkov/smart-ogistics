import { describe, expect, it } from 'vitest';

import { APP_NAME } from '@/shared/config';

describe('shared/config', () => {
  it('exposes app name', () => {
    expect(APP_NAME).toBe('Smart Logistics');
  });
});
