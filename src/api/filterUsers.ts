import { t } from "i18next";

import {
  UsersFetchResponseSchema,
  type UsersFetchResponse,
} from "~types/UsersFetchResponse";

interface FilterUsersParams {
  filterKey: string;
  filterValue: string;
  limit?: number | undefined;
  skip?: number | undefined;
}

export async function filterUsers({
  filterKey,
  filterValue,
  limit,
  skip,
}: FilterUsersParams): Promise<UsersFetchResponse> {
  const params = new URLSearchParams();

  params.set("key", filterKey);
  params.set("value", filterValue);

  if (limit != undefined && limit > 0) {
    params.set("limit", limit.toString());
  }

  if (skip != undefined && skip > 0) {
    params.set("skip", skip.toString());
  }

  const response = await fetch(
    `https://dummyjson.com/users/filter?select=id,username,firstName,lastName,email,image,role&${params.toString()}`,
  );

  if (!response.ok) {
    const errorBody = await response.json();

    throw new Error(errorBody.message ?? t("error.unknown", { ns: "errors" }));
  }

  return response.json().then((json) => UsersFetchResponseSchema.parse(json));
}
