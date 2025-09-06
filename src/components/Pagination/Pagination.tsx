import { Button } from "~ui/Button/Button";

import type { PaginationProps } from "./Pagination.types";

export function Pagination({
  currentPage,
  totalPages,
  onNext,
  onPrevious,
}: PaginationProps) {
  return (
    <div className='grid auto-cols-[1fr] grid-flow-row grid-cols-[1fr_2fr_1fr] grid-rows-[1fr] items-center gap-4 [grid-template-areas:"prev_count_next"] md:grid-cols-[7fr_1fr_1fr] md:[grid-template-areas:"count_prev_next"]'>
      <Button
        disabled={onPrevious == undefined}
        className="[grid-area:prev]"
        onClick={onPrevious}
      >
        Prev
      </Button>
      <p className="text-center text-sm text-gray-700 [grid-area:count] md:text-left">
        Page <span className="font-medium">{currentPage}</span> of{" "}
        <span className="font-medium">{totalPages}</span>
      </p>
      <Button
        disabled={onNext == undefined}
        className="[grid-area:next]"
        onClick={onNext}
      >
        Next
      </Button>
    </div>
  );
}
