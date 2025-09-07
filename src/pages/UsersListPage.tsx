import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDebounceCallback, useMediaQuery } from "usehooks-ts";

import { Pagination } from "~components/Pagination/Pagination";
import { UsersList } from "~components/UsersList/UsersList";
import type { IndexRouteSearchParams } from "~types/IndexRouteSearchParams";
import type { UsersFetchResponse } from "~types/UsersFetchResponse";
import { Button } from "~ui/Button/Button";
import { Container } from "~ui/Container/Container";
import { Input } from "~ui/Input/Input";
import { Select } from "~ui/Select/Select";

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
  const { t: general } = useTranslation("general");

  const [email, setEmail] = useState(params.email);
  const [filterKey, setFilterKey] = useState(params.filterKey);
  const [filterValue, setFilterValue] = useState(params.filterValue);
  const [isFilterPanelVisible, setIsFilterPanelVisible] = useState(false);
  const isViewportGreaterThan768 = useMediaQuery("(min-width: 768px)");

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
        <Container className="space-y-6 p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold md:text-3xl">
              {general("app.title")}
            </h1>
            <Button
              title={
                isFilterPanelVisible
                  ? general("page.usersList.filtersButton.close.title")
                  : general("page.usersList.filtersButton.open.title")
              }
              className="md:hidden"
              onClick={() => setIsFilterPanelVisible(!isFilterPanelVisible)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"
                />
              </svg>
            </Button>
          </div>
          {(isFilterPanelVisible || isViewportGreaterThan768) && (
            <>
              <div className="flex flex-wrap gap-x-2 gap-y-3">
                <div className="w-full md:w-auto">
                  <Input
                    type="email"
                    label={general("page.usersList.filters.label.email")}
                    id="email"
                    value={email}
                    placeholder="Email"
                    onChange={(e) => {
                      setEmail(e.target.value);
                      debounced(e.target.value);
                    }}
                  />
                </div>

                <Select
                  id="gender"
                  label={general("page.usersList.filters.label.gender")}
                  defaultValue={filterKey === "gender" ? filterValue : ""}
                  onChange={(e) => {
                    setFilterKey("gender");
                    setFilterValue(e.currentTarget.value);

                    navigate({
                      to: "/",
                      search: (prev) => ({
                        ...prev,
                        filterKey: "gender",
                        filterValue: e.currentTarget.value,
                        limit,
                        skip: 0,
                      }),
                    });
                  }}
                >
                  <option value="">
                    {general("page.usersList.filters.gender.option.all")}
                  </option>
                  <option value="male">
                    {general("page.usersList.filters.gender.option.male")}
                  </option>
                  <option value="female">
                    {general("page.usersList.filters.gender.option.female")}
                  </option>
                </Select>

                <Select
                  id="role"
                  label={general("page.usersList.filters.label.role")}
                  defaultValue={filterKey === "role" ? filterValue : ""}
                  onChange={(e) => {
                    setFilterKey("role");
                    setFilterValue(e.currentTarget.value);

                    navigate({
                      to: "/",
                      search: (prev) => ({
                        ...prev,
                        filterKey: "role",
                        filterValue: e.currentTarget.value,
                        limit,
                        skip: 0,
                      }),
                    });
                  }}
                >
                  <option value="">
                    {general("page.usersList.filters.role.option.all")}
                  </option>
                  <option value="user">
                    {general("page.usersList.filters.role.option.user")}
                  </option>
                  <option value="moderator">
                    {general("page.usersList.filters.role.option.moderator")}
                  </option>
                  <option value="administrator">
                    {general(
                      "page.usersList.filters.role.option.administrator",
                    )}
                  </option>
                </Select>
              </div>
            </>
          )}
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
