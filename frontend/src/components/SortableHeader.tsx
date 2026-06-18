import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface SortableHeaderProps {
  label: string;
  columnKey: string;
  currentSort: string;
  currentOrder: string;
  onSort: (key: string, order: string) => void;
}

const SortableHeader: React.FC<SortableHeaderProps> = ({ label, columnKey, currentSort, currentOrder, onSort }) => {
  const isSorted = currentSort === columnKey;
  
  const handleClick = () => {
    if (isSorted) {
      onSort(columnKey, currentOrder === 'asc' ? 'desc' : 'asc');
    } else {
      onSort(columnKey, 'asc');
    }
  };

  return (
    <th 
      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
      onClick={handleClick}
    >
      <div className="flex items-center space-x-1 select-none">
        <span>{label}</span>
        {isSorted && (
          currentOrder === 'asc' ? <ArrowUp size={14} className="text-blue-500" /> : <ArrowDown size={14} className="text-blue-500" />
        )}
      </div>
    </th>
  );
};

export default SortableHeader;
