import { z } from "zod";

export const CardInfoSchema = z.object({
  cardExpire: z.string(),
  cardNumber: z.string(),
  cardType: z.string(),
  currency: z.string(),
  iban: z.string(),
});

export type CardInfo = z.infer<typeof CardInfoSchema>;
