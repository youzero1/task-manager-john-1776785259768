'use client';

import type { Filter } from '@/app/page';

interface FilterBarProps {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  activeCount: number;
  completedCount: number;
}

export default function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
}: FilterBarProps) {
  const filters: { label: string; value: Filter; count: number }[] = [
    { label: 'All', value: 'all', count: activeCount + completedCount },
    { label: 'Active', value: 'active', count: activeCount },
    { label: 'Completed', value: 'completed', count: completedCount },
  ];

  return (
    <div className="flex gap-2 mb-4">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            filter === f.value
              ? 'bg-violet-100 text-violet-700'
              : 'text-gray-500 hover:bg-gray-100'
          }`}
        >
          {f.label}
          <span
            className={`text-xs px-1.5 py-0.5 rounded-full ${
              filter === f.value
                ? 'bg-violet-200 text-violet-700'
                : 'bg-gray-100 text-gray-500'
            }`}
          >
            {f.count}
          </span>
        </button>
      ))}
    </div>
  );
}
