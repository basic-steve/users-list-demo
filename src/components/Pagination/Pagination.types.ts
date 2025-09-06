export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onNext: (() => void) | undefined;
  onPrevious: (() => void) | undefined;
}
