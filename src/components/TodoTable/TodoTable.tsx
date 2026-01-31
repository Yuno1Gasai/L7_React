import React from 'react';
import './TodoTable.css';
import type { Todo } from '../../types/todo';
import TodoItem from '../TodoItem/TodoItem';

interface TodoTableProps {
  todos: Todo[];
  onDelete: (id: number) => void;
  onUpdate: (id: number, updatedFields: Partial<Todo>) => void;
}

const TodoTable: React.FC<TodoTableProps> = ({ todos, onDelete, onUpdate }) => {
  if (todos.length === 0) {
    return <div className="empty-table">Нет задач для отображения</div>;
  }

  return (
    <div className="todo-table-wrapper">
      <table className="todo-table">
        <thead>
          <tr>
            <th>Описание</th>
            <th>Статус</th>
            <th>Дедлайн</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TodoTable;