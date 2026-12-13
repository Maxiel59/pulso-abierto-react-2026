import { z } from 'zod';

export const ALLOWED_CURRENCIES = ['usd', 'eur', 'ars'] as const;

export const searchSchema = z.object({
  query: z
    .string()
    .trim()
    .refine((val) => val.length === 0 || val.length >= 2, {
      message: 'Si ingresas un texto de búsqueda, debe tener al menos 2 caracteres.'
    }),
  currency: z.enum(ALLOWED_CURRENCIES, {
    message: 'Selecciona una moneda de cotización válida.'
  }),
  onlyFavorites: z.boolean()
});

export type SearchFormValues = z.infer<typeof searchSchema>;