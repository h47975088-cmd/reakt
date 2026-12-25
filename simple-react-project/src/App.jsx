import React, { useState } from 'react';

const starterTasks = [
  { id: 1, title: 'Изучить основы React', done: true },
  { id: 2, title: 'Создать первый компонент', done: false },
  { id: 3, title: 'Добавить CSS стили', done: false },
];

export default function App() {
  const [tasks, setTasks] = useState(starterTasks);
  const [newTask, setNewTask] = useState('');

  const completedCount = tasks.filter((task) => task.done).length;

  function addTask(event) {
    event.preventDefault();
    const title = newTask.trim();

    if (!title) return;

    setTasks([...tasks, { id: Date.now(), title, done: false }]);
    setNewTask('');
  }

  function toggleTask(id) {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <main className="page">
      <section className="app-card">
        <div className="top-row">
          <div>
            <p className="eyebrow">МОЙ ПЛАНЕР</p>
            <h1>Мои задачи</h1>
            <p className="subtitle">Маленькие шаги ведут к большим результатам.</p>
          </div>
          <div className="logo">✓</div>
        </div>

        <div className="progress-box">
          <div className="progress-info">
            <span>Прогресс на сегодня</span>
            <strong>{tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0}%</strong>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${tasks.length ? (completedCount / tasks.length) * 100 : 0}%` }}
            />
          </div>
          <p>{completedCount} из {tasks.length} задач выполнено</p>
        </div>

        <form className="add-form" onSubmit={addTask}>
          <input
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            placeholder="Напиши новую задачу..."
            aria-label="Новая задача"
          />
          <button type="submit">Добавить</button>
        </form>

        <div className="section-heading">
          <h2>Список задач</h2>
          <span>{tasks.length} всего</span>
        </div>

        {tasks.length === 0 ? (
          <div className="empty-state">
            <span>🎯</span>
            <p>Пока задач нет. Добавь свою первую задачу!</p>
          </div>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li className={`task-item ${task.done ? 'is-done' : ''}`} key={task.id}>
                <label className="task-label">
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span className="custom-check">{task.done ? '✓' : ''}</span>
                  <span className="task-title">{task.title}</span>
                </label>
                <button
                  className="delete-button"
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Удалить задачу: ${task.title}`}
                  title="Удалить"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}

        <footer>Сделано на React <span>•</span> Учись и создавай!</footer>
      </section>
    </main>
  );
}


