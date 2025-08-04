import React from 'react';
import { useDispatch } from 'react-redux';

const TodoItem = ({ todo }) => {
    const dispatch = useDispatch();

    const toggleDone = () => {
        dispatch({ type: 'TOGGLE_TODO', payload: todo.id });
    };

    return (
        <li
            style={{ textDecoration: todo.isDone ? 'line-through' : 'none', cursor: 'pointer' }}
            onClick={toggleDone}
        >
            {todo.description}
        </li>
    );
};

export default TodoItem;
