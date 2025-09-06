import { DetailedUserSchema, type DetailedUser } from "~types/User";

export async function fetchUser(id: number): Promise<DetailedUser> {
  const response = await fetch(`https://dummyjson.com/user/${id}`);

  if (!response.ok) {
    const errorBody = await response.json();

    throw new Error(errorBody.message ?? "Unknown error");
  }

  return response.json().then((json) => DetailedUserSchema.parse(json));
}
