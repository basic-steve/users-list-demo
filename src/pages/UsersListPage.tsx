import { useSuspenseQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import { fetchUsers } from "api/fetchUsers";

import { Pagination } from "~components/Pagination/Pagination";
import { UsersList } from "~components/UsersList/UsersList";
import type { UsersFetchResponse } from "~types/UsersFetchResponse";
import { Container } from "~ui/Container/Container";

const route = getRouteApi("/");

export function UsersListPage() {
  const { limit = 30, skip = 0 } = route.useSearch();
  const navigate = route.useNavigate();

  const { data } = useSuspenseQuery<UsersFetchResponse>({
    queryKey: ["users", limit, skip],
    queryFn: () => fetchUsers({ limit, skip }),
  });

  const { users, total } = data;

  const currentPage = Math.floor(skip / limit) + 1;
  const totalPages = total ? Math.ceil(total / limit) : 1;
  const canGoPrevious = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  const handleNext = canGoNext
    ? () => navigate({ search: { limit, skip: skip + limit } })
    : undefined;

  const handlePrevious = canGoPrevious
    ? () => navigate({ search: { limit, skip: Math.max(0, skip - limit) } })
    : undefined;

  return (
    <div className="flex h-dvh flex-col">
      <header className="border-b border-gray-200 bg-white">
        <Container>
          <h1 className="p-4 text-2xl font-bold md:text-3xl">Users list</h1>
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
