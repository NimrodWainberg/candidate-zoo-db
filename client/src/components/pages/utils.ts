export const getPageNumbers = (
  currentPage: number,
  totalPages: number,
): number[] => {
  const pages: number[] = [];

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }

  let start = Math.max(1, currentPage - 3);
  let end = start + 6;

  if (end > totalPages) {
    end = totalPages;
    start = Math.max(1, end - 6);
  }

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return pages;
};
