import React, { useState } from 'react';
import './TodoPopup.css';
import type { Todo } from '../../types/todo';

interface TodoPopupProps {
  onClose: () => void;
  onSubmit: (todo: Omit<Todo, 'id' | 'createdAt'>) => void;
}

const TodoPopup: React.FC<TodoPopupProps> = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    description: '',
    deadline: '',
    status: 'Активная задача' as const
  });
  
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.description.trim()) {
      setError('Введите описание задачи');
      return;
    }
    
    if (!formData.deadline) {
      setError('Укажите дедлайн');
      return;
    }
    
    onSubmit({
      title: formData.description,
      description: formData.description,
      deadline: formData.deadline,
      priority: 'средний',
      status: formData.status
    });
    
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  return (
    <div className="popup-overlay">
      <div className="popup">
        <div className="popup-header">
          <h2>Добавить задачу</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Описание *</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Введите описание задачи"
              className={error ? 'error' : ''}
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Дедлайн *</label>
              <input
                type="date"
                 min="2000-01-01"
                 max="2100-12-31"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                className={error ? 'error' : ''}
              />
            </div>
            
            <div className="form-group">
              <label>Статус</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Активная задача"> Активная задача</option>
                <option value="Задача выполнена">Задача выполнена</option>
                <option value="Задача отменена">Задача отменена</option>
              </select>
            </div>
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <div className="popup-actions">
            <button type="button" className="cancel-button" onClick={onClose}>
              Отмена
            </button>
            <button type="submit" className="submit-button">
              Создать задачу
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TodoPopup;