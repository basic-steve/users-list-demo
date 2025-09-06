import { z } from "zod";

export const CryptoSchema = z.object({
  coin: z.string(),
  wallet: z.string(),
  network: z.string(),
});

export type Crypto = z.infer<typeof CryptoSchema>;
