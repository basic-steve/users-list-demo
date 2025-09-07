import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useDebounceCallback } from "usehooks-ts";

import { Pagination } from "~components/Pagination/Pagination";
import { UsersList } from "~components/UsersList/UsersList";
import type { IndexRouteSearchParams } from "~types/IndexRouteSearchParams";
import type { UsersFetchResponse } from "~types/UsersFetchResponse";
import { Container } from "~ui/Container/Container";

interface UserListPageProps extends UsersFetchResponse {
  params: IndexRouteSearchParams;
}

export function UsersListPage({
  users,
  total,
  skip,
  limit,
  params,
}: UserListPageProps) {
  const [email, setEmail] = useState(params.email);
  const [filterKey, setFilterKey] = useState(params.filterKey);
  const [filterValue, setFilterValue] = useState(params.filterValue);

  const navigate = useNavigate();

  const currentPage = Math.floor(skip / limit) + 1;
  const totalPages = total ? Math.ceil(total / limit) : 1;
  const canGoPrevious = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  const searchUser = (email: string) =>
    navigate({
      to: "/",
      search: (prev) => ({
        ...prev,
        email,
        limit,
        skip: 0,
      }),
    });
  const debounced = useDebounceCallback(searchUser, 750);

  const handleNext = canGoNext
    ? () =>
        navigate({
          to: "/",
          search: (prev) => ({ ...prev, skip: skip + limit }),
        })
    : undefined;

  const handlePrevious = canGoPrevious
    ? () =>
        navigate({
          to: "/",
          search: (prev) => ({
            ...prev,
            skip: Math.max(0, skip - limit),
          }),
        })
    : undefined;

  return (
    <div className="flex h-dvh flex-col">
      <header className="border-b border-gray-200 bg-white">
        <Container>
          <h1 className="p-4 text-2xl font-bold md:text-3xl">Users list</h1>
          <div className="flex flex-wrap gap-2">
            <div>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                placeholder="Email"
                onChange={(e) => {
                  setEmail(e.target.value);
                  debounced(e.target.value);
                }}
              />
            </div>
            <div>
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                value={filterKey === "gender" ? filterValue : ""}
                onChange={(e) => {
                  setFilterKey("gender");
                  setFilterValue(e.target.value);

                  navigate({
                    to: "/",
                    search: (prev) => ({
                      ...prev,
                      filterKey: "gender",
                      filterValue: e.target.value,
                      limit,
                      skip: 0,
                    }),
                  });
                }}
              >
                <option value="other">All</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div>
              <label htmlFor="role">Role</label>
              <select
                id="role"
                value={filterKey === "role" ? filterValue : ""}
                onChange={(e) => {
                  setFilterKey("role");
                  setFilterValue(e.target.value);

                  navigate({
                    to: "/",
                    search: (prev) => ({
                      ...prev,
                      filterKey: "role",
                      filterValue: e.target.value,
                      limit,
                      skip: 0,
                    }),
                  });
                }}
              >
                <option value="other">All</option>
                <option value="user">User</option>
                <option value="moderator">Moderator</option>
                <option value="administrator">Administrator</option>
              </select>
            </div>
          </div>
        </Container>
      </header>

      <main className="h-full overflow-y-auto">
        <Container>
          <UsersList users={users} />
        </Container>
      </main>
      <footer className="border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
        <nav>
          <Container>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onNext={handleNext}
              onPrevious={handlePrevious}
            />
          </Container>
        </nav>
      </footer>
    </div>
  );
}
