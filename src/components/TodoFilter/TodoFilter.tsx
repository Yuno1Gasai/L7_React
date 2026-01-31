import React from 'react';
import type { FilterType } from '../../types/todo';

interface TodoFilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const TodoFilter: React.FC<TodoFilterProps> = ({ currentFilter, onFilterChange }) => {
  const filters = [
    { key: 'all', label: 'Все задачи' },
    { key: 'active', label: 'Активные задачи' },
    { key: 'completed', label: 'Завершенные задачи' }
  ] as const;

  return (
    <div className="todo-filter">
      {filters.map(({ key, label }) => (
        <button
          key={key}
          className={`filter-button ${currentFilter === key ? 'active' : ''}`}
          onClick={() => onFilterChange(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default TodoFilter;