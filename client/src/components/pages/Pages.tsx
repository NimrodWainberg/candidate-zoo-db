import "./Pages.css";
import { getPageNumbers } from "./utils";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const Pages = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  const handlePreviousPage = (): void => {
    if (currentPage === 1) {
      return;
    }
    onPageChange(currentPage - 1);
  };

  const handleNextPage = (): void => {
    if (currentPage === totalPages) {
      return;
    }
    onPageChange(currentPage + 1);
  };

  return (
    <div className="pagesContainer">
      <a
        className={`pageLink ${currentPage === 1 ? "disabled" : ""}`}
        onClick={handlePreviousPage}>
        Previous
      </a>

      {getPageNumbers(currentPage, totalPages).map((page) => (
        <a
          key={page}
          className={`pageLink ${page === currentPage ? "active" : ""}`}
          onClick={() => onPageChange(page)}>
          {page}
        </a>
      ))}

      <a
        className={`pageLink ${currentPage === totalPages ? "disabled" : ""}`}
        onClick={handleNextPage}>
        Next
      </a>
    </div>
  );
};

export default Pages;
