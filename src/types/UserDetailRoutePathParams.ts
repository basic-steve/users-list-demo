import { z } from "zod";

export const UserDetailRoutePathParamsSchema = z.object({
  id: z.coerce.number(),
});
