import { useState, useReducer, useEffect } from 'react';
import { tasksReducer } from './reducers/tasksReducer';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useFilteredTasks } from './hooks/useFilteredTasks';
import './App.css';

function App() {
  const [savedTasks, setSavedTasks] = useLocalStorage('todo_tasks', []);

  const [tasks, dispatch] = useReducer(tasksReducer, savedTasks);

  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    setSavedTasks(tasks);
  }, [tasks, setSavedTasks]);

  const filteredTasks = useFilteredTasks(tasks, filter);

  const handleAddTask = (e) => {
    e.preventDefault();

    if (inputValue.trim() === '') {
      setError('Ошибка: нельзя добавить пустую задачу!');
      return;
    }

    dispatch({ type: 'ADD', payload: inputValue.trim() });
    setInputValue('');
    setError('');
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    if (error) {
      setError('');
    }
  };

  return (
    <div className="todo-container">
      <h2 className="todo-title">Мой To-Do List</h2>

      <form onSubmit={handleAddTask} className="todo-form">
        <div className="input-group">
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Что нужно сделать?"
            className={`todo-input ${error ? 'input-error' : ''}`}
          />
          <button type="submit" className="add-btn">
            Добавить
          </button>
        </div>

        {error && <p className="error-message">{error}</p>}
      </form>

      <div className="filter-group">
        <button
          type="button"
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Все ({tasks.length})
        </button>
        <button
          type="button"
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Активные ({tasks.filter((t) => !t.completed).length})
        </button>
        <button
          type="button"
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Выполненные ({tasks.filter((t) => t.completed).length})
        </button>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty-message">
          {tasks.length === 0
            ? 'Список задач пуст. Добавьте первую!'
            : 'В этой категории пока нет задач.'}
        </p>
      ) : (
        <ul className="todo-list">
          {filteredTasks.map((item) => (
            <li
              key={item.id}
              className={`todo-item ${item.completed ? 'completed' : ''}`}
            >
              <label className="todo-label">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => dispatch({ type: 'TOGGLE', payload: item.id })}
                  className="todo-checkbox"
                />
                <span className="todo-text">{item.text}</span>
              </label>

              <button
                type="button"
                onClick={() => dispatch({ type: 'REMOVE', payload: item.id })}
                className="delete-btn"
              >
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
