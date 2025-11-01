import React from 'react';
import { Pagination as BootstrapPagination } from 'react-bootstrap';

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  itemsPerPage,
  totalItems,
  showCount = true,
  size = 'md'
}) => {
  if (totalPages <= 1) return null;

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
    
    // Adjust start page if we're near the end
    if (endPage - startPage + 1 < maxPagesToShow) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }
    
    return pageNumbers;
  };

  const pageNumbers = getPageNumbers();
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="d-flex justify-content-between align-items-center mt-4">
      {/* Results Count */}
      {showCount && totalItems > 0 && (
        <div className="text-muted small">
          Showing {startItem}-{endItem} of {totalItems} items
        </div>
      )}
      
      {/* Pagination Controls */}
      <BootstrapPagination size={size} className="mb-0">
        {/* First Page */}
        <BootstrapPagination.First 
          onClick={() => onPageChange(1)} 
          disabled={currentPage === 1}
        />
        
        {/* Previous Page */}
        <BootstrapPagination.Prev 
          onClick={() => onPageChange(currentPage - 1)} 
          disabled={currentPage === 1}
        />
        
        {/* Ellipsis for beginning */}
        {pageNumbers[0] > 1 && (
          <BootstrapPagination.Ellipsis disabled />
        )}
        
        {/* Page Numbers */}
        {pageNumbers.map(number => (
          <BootstrapPagination.Item
            key={number}
            active={number === currentPage}
            onClick={() => onPageChange(number)}
          >
            {number}
          </BootstrapPagination.Item>
        ))}
        
        {/* Ellipsis for end */}
        {pageNumbers[pageNumbers.length - 1] < totalPages && (
          <BootstrapPagination.Ellipsis disabled />
        )}
        
        {/* Next Page */}
        <BootstrapPagination.Next 
          onClick={() => onPageChange(currentPage + 1)} 
          disabled={currentPage === totalPages}
        />
        
        {/* Last Page */}
        <BootstrapPagination.Last 
          onClick={() => onPageChange(totalPages)} 
          disabled={currentPage === totalPages}
        />
      </BootstrapPagination>
    </div>
  );
};

export default Pagination;