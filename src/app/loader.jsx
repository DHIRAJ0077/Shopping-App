import React from 'react';

function Loader() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="animate-spin rounded-full h-24 w-24 border-t-4 border-blue-600"></div>
    </div>
  );
}

export default Loader;
