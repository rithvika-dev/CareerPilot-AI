import React from 'react';

export default function Skeleton({ 
  type = 'text', 
  count = 1, 
  className = '' 
}) {
  const getSkeletonClass = () => {
    switch (type) {
      case 'title':
        return 'skeleton-pulse skeleton-title';
      case 'avatar':
        return 'skeleton-pulse skeleton-avatar';
      case 'text':
      default:
        return 'skeleton-pulse skeleton-text';
    }
  };

  const renderSkeletons = () => {
    const items = [];
    for (let i = 0; i < count; i++) {
      items.push(
        <div 
          key={i} 
          className={`${getSkeletonClass()} ${className}`}
        />
      );
    }
    return items;
  };

  return <>{renderSkeletons()}</>;
}
