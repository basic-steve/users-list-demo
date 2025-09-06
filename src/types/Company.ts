import { z } from "zod";

import { AddressSchema } from "./Address";

export const CompanySchema = z.object({
  department: z.string(),
  name: z.string(),
  title: z.string(),
  address: AddressSchema,
});

export type Company = z.infer<typeof CompanySchema>;
