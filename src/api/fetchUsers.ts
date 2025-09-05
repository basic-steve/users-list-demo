export async function fetchUsers() {
  const response = await fetch("https://dummyjson.com/users");

  if (!response.ok) {
    const errorBody = await response.json();

    if (response.status === 500) {
      throw new Error("Internal Server Error");
    }

    throw new Error(errorBody.message || "Unknown error");
  }

  return await response.json();
}
