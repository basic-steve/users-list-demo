import { UserSchema, type User } from "~types/User";

export async function fetchUser(id: number): Promise<User> {
  const response = await fetch(`https://dummyjson.com/user/${id}`);

  if (!response.ok) {
    const errorBody = await response.json();

    if (response.status === 500) {
      throw new Error("Internal Server Error");
    }

    if (response.status === 400) {
      throw new Error(errorBody.message);
    }

    throw new Error(errorBody.message || "Unknown error");
  }

  return response.json().then((json) => UserSchema.parse(json));
}
