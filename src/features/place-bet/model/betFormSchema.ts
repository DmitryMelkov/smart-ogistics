import { z } from 'zod';

export const createBetFormSchema = (limits: {
  minPrice: number | null;
  maxPrice: number | null;
  betStep: number;
}) => {
  return z.object({
    price: z.coerce
      .number({ invalid_type_error: 'Укажите цену' })
      .positive('Цена должна быть больше 0')
      .superRefine((value, ctx) => {
        if (limits.minPrice != null && value < limits.minPrice) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Минимальная цена: ${limits.minPrice}`,
          });
        }
        if (limits.maxPrice != null && value > limits.maxPrice) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Максимальная цена: ${limits.maxPrice}`,
          });
        }
        if (limits.betStep > 0 && value % limits.betStep !== 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Цена должна быть кратна шагу ${limits.betStep}`,
          });
        }
      }),
  });
};

export type BetFormValues = z.infer<ReturnType<typeof createBetFormSchema>>;
