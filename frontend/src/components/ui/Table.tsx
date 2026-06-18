import React, { ReactNode } from 'react';
import { ArrowUp, ArrowDown, AlertCircle } from 'lucide-react';
import { SkeletonText } from './Skeleton';

export interface Column<T> {
  key: Extract<keyof T, string>;
  label: string;
  sortable?: boolean;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  onSort?: (key: Extract<keyof T, string>) => void;
  sortKey?: string;
  sortOrder?: 'asc' | 'desc';
  isLoading?: boolean;
  emptyIcon?: ReactNode;
  emptyMessage?: string;
}

export function Table<T>({ columns, data, onSort, sortKey, sortOrder, isLoading, emptyIcon, emptyMessage = 'No results found' }: TableProps<T>) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-soft">
      <table className="w-full whitespace-nowrap">
        <thead className="bg-gray-50 border-b border-gray-100">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => col.sortable && onSort && onSort(col.key)}
                className={`table-header ${col.sortable ? 'cursor-pointer hover:bg-gray-100' : ''}`}
              >
                <div className="flex items-center gap-1">
                  {col.label}
                  {col.sortable && sortKey === col.key && (
                    <span className="text-brand-600 ml-1">
                      {sortOrder === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <tr key={i} className="table-row">
                {columns.map((col) => (
                  <td key={col.key} className="table-cell">
                    <SkeletonText width={Math.random() > 0.5 ? '75%' : '50%'} height="1rem" />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-16 text-center text-gray-500">
                <div className="flex flex-col items-center justify-center gap-3">
                  <div className="text-gray-300">
                    {emptyIcon || <AlertCircle className="w-12 h-12" />}
                  </div>
                  <p className="text-sm font-medium">{emptyMessage}</p>
                </div>
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr key={i} className="table-row">
                {columns.map((col) => (
                  <td key={col.key} className="table-cell">
                    {row[col.key] as ReactNode}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
