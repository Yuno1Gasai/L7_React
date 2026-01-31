import React from 'react';
import './TodoItem.css';
import type { Todo } from '../../types/todo';

interface TodoItemProps {
  todo: Todo;
  onDelete: (id: number) => void;
  onUpdate: (id: number, updatedFields: Partial<Todo>) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onDelete, onUpdate }) => {
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onUpdate(todo.id, { status: e.target.value as Todo['status'] });
  };

  const handleDescriptionChange = (e: React.FocusEvent<HTMLDivElement>) => {
    const newDescription = e.target.textContent || '';
    if (newDescription.trim() && newDescription !== todo.description) {
      onUpdate(todo.id, { description: newDescription });
    }
  };

  return (
    <tr className="todo-item">
      <td 
        className="description-cell"
        contentEditable
        suppressContentEditableWarning
        onBlur={handleDescriptionChange}
      >
        {todo.description}
      </td>
      
      <td className="status-cell">
        <select 
          className="status-select"
          value={todo.status}
          onChange={handleStatusChange}
        >
          <option value="Активная задача">Активная задача</option>
          <option value="Задача выполнена">Задача выполнена</option>
          <option value="Задача отменена">Задача отменена</option>
        </select>
      </td>
      
      <td className="deadline-cell">
        <input
          type="date"
          className="deadline-input"
          value={todo.deadline}
          onChange={(e) => onUpdate(todo.id, { deadline: e.target.value })}
        />
      </td>
      
      <td className="action-cell">
        <button
          className="delete-button"
          onClick={() => onDelete(todo.id)}
          title="Удалить задачу"
        >
          🗑️
        </button>
      </td>
    </tr>
  );
};

export default TodoItem;