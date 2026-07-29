import { describe, expect, it } from 'vitest';

import { createBetFormSchema } from '@features/place-bet/model/betFormSchema';

describe('createBetFormSchema', () => {
  const schema = createBetFormSchema({
    minPrice: 1000,
    maxPrice: 5000,
    betStep: 500,
  });

  it('accepts valid price', () => {
    expect(schema.safeParse({ price: 1500 }).success).toBe(true);
  });

  it('rejects non-positive price', () => {
    expect(schema.safeParse({ price: 0 }).success).toBe(false);
  });

  it('rejects price outside min/max and non-step values', () => {
    expect(schema.safeParse({ price: 500 }).success).toBe(false);
    expect(schema.safeParse({ price: 6000 }).success).toBe(false);
    expect(schema.safeParse({ price: 1250 }).success).toBe(false);
  });
});
