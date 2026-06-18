import React from 'react';
import clsx from 'clsx';

interface SkeletonProps {
  width?: string;
  height?: string;
  className?: string;
}

const ShimmerBase: React.FC<SkeletonProps> = ({ width, height, className }) => (
  <div
    style={{ width, height }}
    className={clsx('bg-gray-200 animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:400%_100%]', className)}
  />
);

export const SkeletonText: React.FC<SkeletonProps> = ({ width = '100%', height = '1rem', className }) => (
  <ShimmerBase width={width} height={height} className={clsx('rounded', className)} />
);

export const SkeletonCard: React.FC<SkeletonProps> = ({ width = '100%', height = '150px', className }) => (
  <ShimmerBase width={width} height={height} className={clsx('rounded-2xl', className)} />
);

export const SkeletonAvatar: React.FC<SkeletonProps> = ({ width = '48px', height = '48px', className }) => (
  <ShimmerBase width={width} height={height} className={clsx('rounded-full', className)} />
);
