import React from 'react';
import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';

const TodoList = ({ filter }) => {
    const todos = useSelector(state => state.todos);

    const filteredTodos = todos.filter(todo => {
        if (filter === 'all') return true;
        if (filter === 'done') return todo.isDone;
        if (filter === 'not_done') return !todo.isDone;
        return true;
    });

    return (
        <ul>
            {filteredTodos.map(todo => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </ul>
    );
};

export default TodoList;
