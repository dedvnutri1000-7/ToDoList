import React from 'react';
import Header from './components/Layout/Header';
import TodoList from './components/Todo/TodoList';
import './App.css';

function App() {
    return (
        <div>
            <Header />
            <TodoList />
        </div>
    );
}

export default App;