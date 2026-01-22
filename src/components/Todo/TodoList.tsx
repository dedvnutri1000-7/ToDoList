import React, { useState, useEffect } from 'react';
import './TodoList.css';

interface Task {
    id: number;
    text: string;
    done: boolean;
    date: string;
}

function TodoList() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [input, setInput] = useState('');

    // Загрузка из localStorage
    useEffect(() => {
        const saved = localStorage.getItem('tasks');
        if (saved) {
            setTasks(JSON.parse(saved));
        }
    }, []);

    // Сохранение в localStorage
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        const newTask: Task = {
            id: Date.now(),
            text: input,
            done: false,
            date: new Date().toLocaleDateString()
        };
        setTasks([...tasks, newTask]);
        setInput('');
    };

    const toggleTask = (id: number) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, done: !task.done } : task
        ));
    };

    const deleteTask = (id: number) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const completed = tasks.filter(t => t.done).length;

    return (
        <div className="container">
            <h2 className={"main-text"}>Список задач</h2>

            <div className="stats">
                Всего: {tasks.length} | Сделано: {completed}
            </div>

            <form onSubmit={addTask} className="form">
                <input
                    className="input"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Напишите задачу..."
                />
                <button className="button" type="submit">
                    Добавить
                </button>
            </form>

            {(() => {
                if (tasks.length === 0) {
                    return <div className="empty">Нет задач. Добавьте первую!</div>;
                } else {
                    return (
                        <div>
                            {tasks.map(task => {
                                if (task.done) {
                                    return (
                                        <div key={task.id} className="item done">
                                            <input
                                                type="checkbox"
                                                checked={true}
                                                onChange={() => toggleTask(task.id)}
                                            />
                                            <span>{task.text}</span>
                                            <small style={{marginRight: '10px'}}>{task.date}</small>
                                            <button className="delete" onClick={() => deleteTask(task.id)}>
                                                Удалить
                                            </button>
                                        </div>
                                    );
                                } else {
                                    return (
                                        <div key={task.id} className="item">
                                            <input
                                                type="checkbox"
                                                checked={false}
                                                onChange={() => toggleTask(task.id)}
                                            />
                                            <span>{task.text}</span>
                                            <small style={{marginRight: '10px'}}>{task.date}</small>
                                            <button className="delete" onClick={() => deleteTask(task.id)}>
                                                Удалить
                                            </button>
                                        </div>
                                    );
                                }
                            })}
                        </div>
                    );
                }
            })()}
        </div>
    );
}

export default TodoList;