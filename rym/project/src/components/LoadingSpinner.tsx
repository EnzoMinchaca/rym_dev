'use client';

import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex items-center justify-center py-12" data-testid="loading-spinner" role="status" aria-label="Loading characters">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-gray-200 rounded-full animate-spin border-t-green-500"></div>
        <div className="absolute inset-0 w-16 h-16 border-4 border-transparent rounded-full animate-ping border-t-green-300"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;