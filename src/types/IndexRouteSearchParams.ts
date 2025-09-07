import { z } from "zod";

export const IndexRouteSearchParamsSchema = z.object({
  skip: z.number().min(0).optional(),
  email: z.string().optional(),
  filterKey: z.string().optional(),
  filterValue: z.string().optional(),
});

export type IndexRouteSearchParams = z.infer<
  typeof IndexRouteSearchParamsSchema
>;
