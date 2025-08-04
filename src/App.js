import React, { useState } from 'react';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';

const App = () => {
    const [filter, setFilter] = useState('all');

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
            <h1>Todo Redux</h1>
            <AddTodo />

            <div style={{ marginTop: '20px', marginBottom: '20px' }}>
                <button onClick={() => setFilter('all')} style={{ marginRight: 10 }}>Tous</button>
                <button onClick={() => setFilter('done')} style={{ marginRight: 10 }}>Effectués</button>
                <button onClick={() => setFilter('not_done')}>Non effectués</button>
            </div>

            <TodoList filter={filter} />
        </div>
    );
};

export default App;
