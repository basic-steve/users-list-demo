import { z } from "zod";

export const GenderSchema = z.union([z.literal("male"), z.literal("female")]);

export type Gender = z.infer<typeof GenderSchema>;
