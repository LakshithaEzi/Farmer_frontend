import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="relative">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-600"></div>
        <div className="absolute top-0 left-0 h-16 w-16 rounded-full border-t-4 border-green-300 animate-pulse"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;