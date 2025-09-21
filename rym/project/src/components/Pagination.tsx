'use client';

import React from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const getPageNumbers = () => {
    const pages = [];
    const showPages = 5;
    
    if (totalPages <= showPages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, 5);
      } else if (currentPage >= totalPages - 2) {
        pages.push(totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(currentPage - 2, currentPage - 1, currentPage, currentPage + 1, currentPage + 2);
      }
    }
    
    return pages;
  };

  const pages = getPageNumbers();

  const handlePageClick = (page: number) => {
    if (page !== currentPage && page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button
        onClick={() => handlePageClick(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm border border-gray-300 
                   rounded-xl hover:bg-white/95 disabled:opacity-50 disabled:cursor-not-allowed 
                   transition-all duration-200 text-gray-700 font-medium"
      >
        <ChevronLeft className="h-4 w-4" />
        Previous
      </button>
      
      {currentPage > 3 && totalPages > 5 && (
        <>
          <button
            onClick={() => handlePageClick(1)}
            className="px-4 py-2 bg-white/90 backdrop-blur-sm border border-gray-300 rounded-xl 
                       hover:bg-white/95 transition-all duration-200 text-gray-700 font-medium"
          >
            1
          </button>
          {currentPage > 4 && (
            <div className="flex items-center justify-center w-10 h-10">
              <MoreHorizontal className="h-4 w-4 text-gray-400" />
            </div>
          )}
        </>
      )}
      
      {pages.map(page => (
        <button
          key={page}
          onClick={() => handlePageClick(page)}
          className={`px-4 py-2 rounded-xl transition-all duration-200 font-medium ${
            page === currentPage
              ? 'bg-green-500 text-white shadow-lg scale-105'
              : 'bg-white/90 backdrop-blur-sm border border-gray-300 hover:bg-white/95 text-gray-700 hover:scale-105'
          }`}
        >
          {page}
        </button>
      ))}
      
      {currentPage < totalPages - 2 && totalPages > 5 && (
        <>
          {currentPage < totalPages - 3 && (
            <div className="flex items-center justify-center w-10 h-10">
              <MoreHorizontal className="h-4 w-4 text-gray-400" />
            </div>
          )}
          <button
            onClick={() => handlePageClick(totalPages)}
            className="px-4 py-2 bg-white/90 backdrop-blur-sm border border-gray-300 rounded-xl 
                       hover:bg-white/95 transition-all duration-200 text-gray-700 font-medium"
          >
            {totalPages}
          </button>
        </>
      )}
      
      <button
        onClick={() => handlePageClick(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm border border-gray-300 
                   rounded-xl hover:bg-white/95 disabled:opacity-50 disabled:cursor-not-allowed 
                   transition-all duration-200 text-gray-700 font-medium"
      >
        Next
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
};

export default Pagination;