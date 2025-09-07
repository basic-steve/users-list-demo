import { t } from "i18next";

import {
  UsersFetchResponseSchema,
  type UsersFetchResponse,
} from "~types/UsersFetchResponse";

interface SearchUsers {
  email: string;
  limit?: number | undefined;
  skip?: number | undefined;
}

export async function searchUsers({
  email,
  limit,
  skip,
}: SearchUsers): Promise<UsersFetchResponse> {
  const params = new URLSearchParams();

  params.set("q", email);

  if (limit != undefined && limit > 0) {
    params.set("limit", limit.toString());
  }

  if (skip != undefined && skip > 0) {
    params.set("skip", skip.toString());
  }

  const response = await fetch(
    `https://dummyjson.com/users/search?select=id,username,firstName,lastName,email,image,role&${params.toString()}`,
  );

  if (!response.ok) {
    const errorBody = await response.json();

    throw new Error(errorBody.message ?? t("error.unknown", { ns: "errors" }));
  }

  return response.json().then((json) => UsersFetchResponseSchema.parse(json));
}
