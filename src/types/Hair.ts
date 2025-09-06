import { z } from "zod";

export const HairSchema = z.object({
  color: z.string(),
  type: z.string(),
});

export type Hair = z.infer<typeof HairSchema>;
