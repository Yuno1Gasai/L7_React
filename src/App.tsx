import { useState } from 'react';
import './App.css';
import TodoTable from './components/TodoTable/TodoTable';
import TodoPopup from './components/TodoPopup/TodoPopup';
import type { Todo } from './types/todo';

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: 1,
      title: 'Выполнить ЛР7',
      description: 'Выполнить ЛР7',
      deadline: '2026-12-31',
      priority: 'высокий',
      status: 'Активная задача',
      createdAt: '2024-01-15'
    },
    {
      id: 2,
      title: 'Сдать курсач по БД',
      description: 'Сдать курсач по БД',
      deadline: '2026-01-20',
      priority: 'средний',
      status: 'Задача выполнена',
      createdAt: '2026-01-10'
    },
    {
      id: 3,
      title: 'Найти работу',
      description: 'Найти работу',
      deadline: '2026-01-20',
      priority: 'средний',
      status: 'Задача выполнена',
      createdAt: '2024-01-10'
    }
  ]);

  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const addTodo = (newTodo: Omit<Todo, 'id' | 'createdAt'>) => {
    const todoWithId: Todo = {
      ...newTodo,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    setTodos([...todos, todoWithId]);
    setIsPopupOpen(false);
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const updateTodo = (id: number, updatedFields: Partial<Todo>) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, ...updatedFields } : todo
    ));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') {
      return todo.status === 'Активная задача';
    }
    if (filter === 'completed') {
      return todo.status === 'Задача выполнена' || todo.status === 'Задача отменена';
    }
    return true;
  });
  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <button 
              className={`filter-link ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              Все задачи
            </button>
            <button 
              className={`filter-link ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Активные задачи
            </button>
          </div>
          
          <div className="header-right">
            <button 
              className={`filter-link ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Выполненные задачи
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="table-container">
          <TodoTable
            todos={filteredTodos}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
          />
        </div>
        
        <button 
          className="add-button-bottom"
          onClick={() => setIsPopupOpen(true)}
        >
          Добавить задачу
        </button>
      </main>

      {isPopupOpen && (
        <TodoPopup
          onClose={() => setIsPopupOpen(false)}
          onSubmit={addTodo}
        />
      )}
    </div>
  );
}
//ВдовиченкоТ-296
export default App;