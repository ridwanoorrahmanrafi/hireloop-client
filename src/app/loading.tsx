import React from 'react';

export default function Loading() {
  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center bg-[#faf8f5] dark:bg-[#121110]">
      <div className="text-center space-y-4">
        <div className="relative w-16 h-16 mx-auto">
          <div className="w-16 h-16 border-4 border-orange-200 dark:border-orange-950 rounded-full" />
          <div className="w-16 h-16 border-4 border-orange-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0" />
        </div>
        <div>
          <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
            Loading HireLoop Platform
          </h3>
          <p className="text-xs text-stone-500 mt-1">Retrieving verified machinery fleet data...</p>
        </div>
      </div>
    </div>
  );
}
