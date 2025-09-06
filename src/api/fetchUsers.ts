import {
  UsersFetchResponseSchema,
  type UsersFetchResponse,
} from "~types/UsersFetchResponse";

export async function fetchUsers(): Promise<UsersFetchResponse> {
  const response = await fetch(
    "https://dummyjson.com/users?select=id,username,firstName,lastName,email,image,role",
  );

  if (!response.ok) {
    const errorBody = await response.json();

    throw new Error(errorBody.message ?? "Unknown error");
  }

  return response.json().then((json) => UsersFetchResponseSchema.parse(json));
}
