import { z } from "zod";

import { CoordinatesSchema } from "./Coordinates";

export const AddressSchema = z.object({
  address: z.string(),
  city: z.string(),
  state: z.string(),
  stateCode: z.string(),
  postalCode: z.string(),
  coordinates: CoordinatesSchema,
  country: z.string(),
});

export type Address = z.infer<typeof AddressSchema>;
