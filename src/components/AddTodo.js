import React, { useState } from 'react';
import { useDispatch } from 'react-redux';

const AddTodo = () => {
    const [description, setDescription] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = e => {
        e.preventDefault();
        if (description.trim() === '') return;

        dispatch({
            type: 'ADD_TODO',
            payload: {
                id: Date.now(),
                description,
                isDone: false
            }
        });
        setDescription('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Ajouter une tâche"
            />
            <button type="submit">Ajouter</button>
        </form>
    );
};

export default AddTodo;
