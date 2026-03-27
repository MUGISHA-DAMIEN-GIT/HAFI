import React from 'react';

const Skeleton = ({ className }) => (
  <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
);

export const ProviderCardSkeleton = () => (
  <div className="bg-white rounded-lg shadow-md p-4">
    <Skeleton className="h-48 w-full mb-4" />
    <Skeleton className="h-6 w-3/4 mb-2" />
    <Skeleton className="h-4 w-1/2 mb-2" />
    <Skeleton className="h-4 w-full mb-2" />
    <Skeleton className="h-10 w-full" />
  </div>
);

export const ProfileSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-32 w-32 rounded-full mx-auto" />
    <Skeleton className="h-8 w-48 mx-auto" />
    <Skeleton className="h-4 w-64 mx-auto" />
    <div className="grid grid-cols-3 gap-4 mt-6">
      <Skeleton className="h-20" />
      <Skeleton className="h-20" />
      <Skeleton className="h-20" />
    </div>
  </div>
);