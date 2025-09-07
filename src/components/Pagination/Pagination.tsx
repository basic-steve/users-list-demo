import { useTranslation } from "react-i18next";

import { Button } from "~ui/Button/Button";

import type { PaginationProps } from "./Pagination.types";

export function Pagination({
  currentPage,
  totalPages,
  onNext,
  onPrevious,
}: PaginationProps) {
  const { t: general } = useTranslation("general");

  return (
    <div className='grid auto-cols-[1fr] grid-flow-row grid-cols-[1fr_2fr_1fr] grid-rows-[1fr] items-center gap-4 [grid-template-areas:"prev_count_next"] md:grid-cols-[7fr_1fr_1fr] md:[grid-template-areas:"count_prev_next"]'>
      <Button
        disabled={onPrevious == undefined}
        className="[grid-area:prev]"
        onClick={onPrevious}
      >
        {general("pagination.button.prev")}
      </Button>
      <p className="text-center text-sm text-gray-700 [grid-area:count] md:text-left">
        {general("pagination.label.page")}{" "}
        <span className="font-medium">{currentPage}</span>{" "}
        {general("pagination.label.of")}{" "}
        <span className="font-medium">{totalPages}</span>
      </p>
      <Button
        disabled={onNext == undefined}
        className="[grid-area:next]"
        onClick={onNext}
      >
        {general("pagination.button.next")}
      </Button>
    </div>
  );
}
